const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require.resolve('../renderer.js'), 'utf8');
const start = source.indexOf('async function installDownloadedUpdate()');
const end = source.indexOf('\nlet set = { model:', start);

async function scenario({ busy = false, current = false, failDownload = false, failSave = false } = {}) {
  const button = {}, calls = [];
  const context = {
    requestingUpdate: false, update: { status: 'idle' },
    pendingWrites: new Map(), dirtyFiles: new Set(['other.js']), untitledFiles: new Set(),
    files: { 'other.js': 'changed' },
    $: () => button, promptWorkPending: () => busy, drawUpdate() {},
    saveAllFiles: async () => {
      if (failSave) return false;
      calls.push('save');
      context.dirtyFiles.clear();
      return true;
    },
    errMsg: error => error.message, saveChats: () => calls.push('chats'),
    acceptUpdate: state => { context.update = state; },
    api: {
      updateCheck: async () => { calls.push('check'); return { status: current ? 'current' : 'available' }; },
      updateDownload: async () => { calls.push('download'); return failDownload ? { status: 'error', phase: 'download' } : { status: 'ready' }; },
      updateInstall: async () => { calls.push('install'); return true; }
    }
  };
  vm.runInNewContext(source.slice(start, end), context);
  assert.deepEqual(calls, []);
  await Promise.all([button.onclick(), button.onclick()]);
  assert.deepEqual(calls, ['check']);
  if (current) return;
  await button.onclick();
  assert.deepEqual(calls, ['check', 'download']);
  if (failDownload) {
    failDownload = false;
    await button.onclick();
    assert.deepEqual(calls, ['check', 'download', 'download']);
    return;
  }
  if (busy) {
    await button.onclick();
    busy = false;
    await Promise.resolve();
    assert.deepEqual(calls, ['check', 'download']);
  }
  await button.onclick();
  if (failSave) {
    assert.deepEqual(calls, ['check', 'download']);
    assert.equal(context.update.status, 'ready');
    failSave = false;
    await button.onclick();
  }
  assert.deepEqual(calls, ['check', 'download', 'save', 'chats', 'install']);
}

(async () => {
  await scenario(); await scenario({ busy: true }); await scenario({ current: true });
  await scenario({ failDownload: true }); await scenario({ failSave: true });
  console.log('PASS: check, download and installation require separate clicks; retries remain manual');
})().catch(error => { console.error(error); process.exitCode = 1; });
