const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require.resolve('../renderer.js'), 'utf8');
const start = source.indexOf("$('#upopen').onclick =");
const end = source.indexOf('\nlet set = { model:', start);

async function scenario({ busy = false, defer = false, startJob = false, current = false, failDownload = false, failSave = false } = {}) {
  const button = {}, calls = [], open = { focus() {} }, close = {};
  const modal = { classList: { remove() {}, add() {} }, focus() {}, addEventListener() {} };
  const context = {
    restartAfterDownload: false, document: modal, matchMedia: () => ({ matches: true }), requestingUpdate: false, update: { status: 'idle' },
    pendingWrites: new Map(), dirtyFiles: new Set(['other.js']), untitledFiles: new Set(),
    files: { 'other.js': 'changed' },
    $: id => ({ '#upbtn': button, '#upopen': open, '#upclose': close }[id] || modal), promptWorkPending: () => busy, drawUpdate() {},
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
      updateDownload: async () => { calls.push('download'); if (defer) close.onclick(); if (startJob) busy = true; return failDownload ? { status: 'error', phase: 'download' } : { status: 'ready' }; },
      updateInstall: async () => { calls.push('install'); return true; }
    }
  };
  vm.runInNewContext(source.slice(start, end), context);
  assert.deepEqual(calls, []);
  await Promise.all([open.onclick(), open.onclick()]);
  assert.deepEqual(calls, ['check']);
  if (current) return;
  if (busy) {
    await button.onclick();
    assert.deepEqual(calls, ['check']);
    busy = false;
  }
  await Promise.all([button.onclick(), button.onclick()]);
  const expected = ['check', 'download'];
  if (failDownload || defer || startJob || failSave) {
    assert.deepEqual(calls, expected);
    assert.equal(context.update.status, failDownload ? 'error' : 'ready');
    if (failDownload) expected.push('download');
    failDownload = failSave = busy = false;
    await button.onclick();
  }
  assert.deepEqual(calls, [...expected, 'save', 'chats', 'install']);
}

(async () => {
  await scenario(); await scenario({ busy: true }); await scenario({ current: true });
  await scenario({ failDownload: true }); await scenario({ failSave: true });
  await scenario({ defer: true }); await scenario({ startJob: true });
  console.log('PASS: check on open, one-click installation, retries and deferred restart');
})().catch(error => { console.error(error); process.exitCode = 1; });
