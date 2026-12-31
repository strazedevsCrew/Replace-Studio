const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const create = require('../update-service');
class Fake extends EventEmitter {
  checks = 0; downloads = 0; installs = 0;
  httpExecutor = { requestTimeout: 123 };
  info = { version: '2.0.462' };
  async checkForUpdates() { this.checks++; if (this.checkError) throw Error('offline'); return { updateInfo: this.info }; }
  async downloadUpdate() { this.downloads++; this.emit('download-progress', { percent: 125, transferred: 12, total: 20, bytesPerSecond: 3 }); if (this.downloadError) throw Error('broken'); return ['verified.exe']; }
  quitAndInstall() { this.installs++; }
}
(async () => {
  assert.equal(create({ version: '2.0.461' }).snapshot().status, 'disabled');
  const updater = new Fake(); let busy = true; const states = [];
  const service = create({ version: '2.0.461', updater, canInstall: () => !busy, emit: state => states.push(state) });
  await Promise.all([service.check(), service.check(), service.check()]);
  assert.equal(updater.checks, 1); assert.equal(updater.downloads, 0);
  assert.equal(service.snapshot().status, 'available'); assert.equal(service.install(), false);
  assert.equal(updater.httpExecutor.requestTimeout, 123);
  updater.downloadError = true; await service.download();
  assert.equal(service.snapshot().phase, 'download'); assert.equal(service.snapshot().status, 'error');
  updater.downloadError = false; await Promise.all([service.download(), service.download()]);
  assert.equal(updater.downloads, 2); assert.equal(service.snapshot().status, 'ready');
  assert(states.some(s => s.status === 'downloading' && s.percent === 100));
  updater.checkError = true; await service.check();
  assert.equal(service.snapshot().status, 'ready');
  assert(states.every((s, i) => !i || s.revision > states[i - 1].revision));
  assert.equal(service.install(), false); busy = false;
  assert.equal(service.install(), true); assert.equal(service.install(), false); assert.equal(updater.installs, 1);
  const newer = new Fake(); newer.info.version = '2.0.460';
  const current = create({ version: '2.0.461', updater: newer });
  await current.check(); assert.equal(current.snapshot().status, 'current');
  assert.equal(current.snapshot().latest, '2.0.460');
  assert.equal((await current.download()).status, 'current');
  newer.info.version = 'garbage'; await current.check(); assert.equal(current.snapshot().status, 'error');
  const offline = new Fake();
  offline.checkError = true;
  const backgroundService = create({ version: '2.0.461', updater: offline });
  assert.equal((await backgroundService.check({ background: true })).status, 'idle');
  const autoCheck = backgroundService.check({ background: true });
  assert.equal(backgroundService.check(), autoCheck);
  assert.equal((await autoCheck).status, 'error');
  offline.checkError = false;
  await backgroundService.check({ background: true });
  offline.checkError = true;
  const stillAvailable = await backgroundService.check({ background: true });
  assert.equal(stillAvailable.status, 'available');
  assert.equal(stillAvailable.latest, '2.0.462');
  const next = new Fake(); const svc = create({ version: '2.0.461', updater: next });
  await svc.check(); await svc.download(); next.info.version = '2.0.463'; await svc.check();
  assert.equal(svc.snapshot().status, 'available'); assert.equal(svc.install(), false);
  await svc.download(); assert.equal(svc.snapshot().latest, '2.0.463'); assert.equal(svc.install(), true);
  console.log('PASS: serialized checks/downloads, explicit download, retries, offline ready, monotonic revisions, versions and install guards');
})().catch(error => { console.error(error); process.exitCode = 1; });
