const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const main = fs.readFileSync(require.resolve('../main.js'), 'utf8');
const createUpdateService = require('../update-service');
const { EventEmitter } = require('node:events');

const updater = new EventEmitter();
const calls = [];
updater.checkForUpdates = async () => { calls.push('check'); return { updateInfo: { version: '2.0.521' } }; };
const handlers = new Map();
const timers = [];
const schedule = (kind, callback, delay) => {
  const timer = { kind, callback, delay, unreferenced: false };
  timers.push(timer);
  return { unref: () => { timer.unreferenced = true; } };
};
const context = {
  app: { isPackaged: true, getVersion: () => '2.0.520' },
  process: { resourcesPath: '/resources' }, path: require('node:path'), existsSync: () => true,
  require: id => ({ 'electron-updater': { autoUpdater: updater }, './update-service': createUpdateService })[id],
  ipcMain: { handle: (name, handler) => handlers.set(name, handler) },
  preferences: { get: () => ({ autoUpdates: true }), configureUpdater() {} },
  setTimeout: (callback, delay) => schedule('startup', callback, delay),
  setInterval: (callback, delay) => schedule('periodic', callback, delay),
  win: null
};
vm.runInNewContext(main.slice(main.indexOf('let updater = null;'), main.indexOf('// Acknowledgements live in userData')) + '\ninitUpdates();', context);
(async () => {
  assert.equal(handlers.get('update:state')().status, 'idle');
  assert.deepEqual(calls, []);
  assert.equal(updater.autoDownload, false);
  assert.equal(updater.autoInstallOnAppQuit, false);
  assert.deepEqual(timers.map(({ kind, delay, unreferenced }) => [kind, delay, unreferenced]), [
    ['startup', 5000, true], ['periodic', 3600000, true]
  ]);
  assert.equal((await timers[0].callback()).status, 'available');
  assert.equal((await timers[1].callback()).status, 'available');
  assert.equal((await handlers.get('update:check')()).status, 'available');
  assert.deepEqual(calls, ['check', 'check', 'check']);
  console.log('PASS: packaged startup and periodic checks detect updates without downloading');
})().catch(error => { console.error(error); process.exitCode = 1; });
