const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('main.js', 'utf8');
const start = source.indexOf('function run(args,');
const end = source.indexOf("ipcMain.handle('codex:login'", start);
function create(installingUpdate = false, missing = false) {
  const handlers = new Map();
  const context = vm.createContext({
    installingUpdate, proc: null, process, os: require('node:os'),
    spawn: missing ? () => { throw Object.assign(new Error('NOT_FOUND'), { code: 'ENOENT' }); } : require('node:child_process').spawn,
    setTimeout, clearTimeout, killTree: p => p.kill(),
    ipcMain: { handle: (name, handler) => handlers.set(name, handler) }
  });
  vm.runInContext(source.slice(start, end), context);
  return handlers.get('codex:check');
}
(async () => {
  for (let restart = 0; restart < 2; restart++) {
    const result = await create()();
    assert.equal(result.ok, true, JSON.stringify(result));
    assert.match(result.version, /codex-cli/);
  }
  const blocked = await create(true)();
  assert.equal(blocked.ok, false);
  assert.match(blocked.err, /Update/);
  const missing = await create(false, true)();
  assert.equal(missing.ok, false);
  assert.equal(missing.err, 'Error: NOT_FOUND');
  console.log('PASS: two fresh startup checks, update installation guard, and startup error reporting');
})().catch(error => { console.error(error); process.exitCode = 1; });
