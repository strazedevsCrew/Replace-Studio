const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');
const main = fs.readFileSync('main.js', 'utf8');
const start = main.indexOf("ipcMain.handle('codex:run'");
const end = main.indexOf("ipcMain.handle('codex:cancel'", start);
let handler;
const image = require('node:path').resolve('build/icon.png');
const context = vm.createContext({
  ipcMain: { handle: (_name, fn) => { handler = fn; } },
  safe() {}, fs: fs.promises, imagePath: () => image, process, proc: null,
  preferences: { get: () => ({}) }, setTimeout, clearTimeout,
  run: (args, options) => ({ args, options })
});
vm.runInContext(main.slice(start, end), context);
(async () => {
  for (const images of [[], ['one'], ['one', 'two']]) {
    const result = await handler({ sender: {} }, { root: process.cwd(), prompt: 'stdin prompt', images });
    assert.deepEqual(Array.from(result.args.slice(-2)), ['--', '-']);
    assert.equal(result.options.input, 'stdin prompt');
    // Exercise the installed CLI parser without sending a model request.
    const imageArgs = result.args.slice(result.args.indexOf('--image') < 0 ? result.args.length - 2 : result.args.indexOf('--image'));
    const command = ['codex', 'debug', 'prompt-input', ...imageArgs].join(' ');
    const parsed = spawnSync(command, { shell: true, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
    assert.equal(parsed.status, 0, parsed.stderr);
    const output = JSON.parse(parsed.stdout);
    const imageItems = [];
    const visit = value => {
      if (!value || typeof value !== 'object') return;
      if (value.type === 'input_image' || value.type === 'local_image') imageItems.push(value);
      for (const child of Object.values(value)) if (typeof child === 'object') visit(child);
    };
    visit(output);
    assert.equal(imageItems.length, images.length);
  }
  console.log('PASS: actual IPC arguments and installed Codex parser with zero, one and two images; stdin sentinel is not an image');
})().catch(error => { console.error(error); process.exitCode = 1; });
