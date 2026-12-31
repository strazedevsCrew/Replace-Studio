const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');

const launcher = require.resolve('../run-electron-diagnostic.cjs');

function launch(source, args = []) {
  const env = { ...process.env, ELECTRON_RUN_AS_NODE: '1' };
  delete env.NODE_TEST_CONTEXT;
  const child = spawn(process.execPath, [launcher, source, ...args], {
    env,
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true
  });
  const closed = new Promise((resolve, reject) => {
    child.once('error', reject);
    child.once('close', resolve);
  });
  return { child, closed };
}

test('Electron diagnostics survive disconnected stdout and stderr', async () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'replace-studio-diagnostic-'));
  try {
    const source = path.join(directory, 'pipe-test.cjs');
    const result = path.join(directory, 'finished');
    const proceed = path.join(directory, 'proceed');
    fs.writeFileSync(source, `
      const fs = require('node:fs');
      const { once } = require('node:events');
      const { app, BrowserWindow } = require('electron');
      const [profile, proceed, result] = process.argv.slice(3);
      app.setPath('userData', profile);
      app.whenReady().then(async () => {
        const window = new BrowserWindow({ show: false });
        await window.loadURL('about:blank');
        console.log('ready');
        while (!fs.existsSync(proceed)) {
          await new Promise(resolve => setTimeout(resolve, 20));
        }
        const output = 'x'.repeat(1024 * 1024);
        for (const stream of [process.stdout, process.stderr]) {
          if (!stream.write(output)) await once(stream, 'drain');
          if (!stream.write(output)) await once(stream, 'drain');
        }
        fs.writeFileSync(result, 'finished');
        app.quit();
      });
    `);
    const { child, closed } = launch(source, [path.join(directory, 'profile'), proceed, result]);
    let stdout = '';
    child.stdout.setEncoding('utf8').on('data', chunk => {
      stdout += chunk;
      if (!stdout.includes('ready')) return;
      child.stdout.destroy();
      child.stderr.destroy();
      fs.writeFileSync(proceed, '');
    });
    assert.equal(await closed, 0);
    assert.equal(fs.readFileSync(result, 'utf8'), 'finished');
  } finally {
    fs.rmSync(directory, { recursive: true, force: true, maxRetries: 5 });
  }
});

test('Electron diagnostic startup errors exit with a message on stderr', async () => {
  const { child, closed } = launch(path.join(__dirname, 'missing-diagnostic.cjs'));
  let stderr = '';
  child.stderr.setEncoding('utf8').on('data', chunk => { stderr += chunk; });
  assert.equal(await closed, 1);
  assert.match(stderr, /Cannot find module .*missing-diagnostic\.cjs/);
});
