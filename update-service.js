const semver = require('semver');

// One owner for update operations. The renderer only receives immutable snapshots.
module.exports = function createUpdateService({ version, updater, emit = () => {}, canInstall = () => true, install = () => updater.quitAndInstall(true, true), beforeCheck = () => {} }) {
  let state = { status: updater ? 'idle' : 'disabled', version, checkedAt: null, revision: 0 };
  let operation = null;
  let downloaded = null;
  let reportCheckError = false;
  const snapshot = () => ({ ...state });
  const set = (status, extra = {}) => {
    state = { ...state, status, message: '', ...extra, revision: state.revision + 1 };
    emit(snapshot());
    return snapshot();
  };
  const fail = (error, phase) => set('error', { phase, message: String(error?.message || error), percent: 0 });
  if (updater) {
    updater.autoDownload = false;
    updater.autoInstallOnAppQuit = false;
    updater.autoRunAppAfterInstall = true;
    updater.allowDowngrade = false;
    updater.on('error', error => {
      if (state.status === 'installing') fail(error, 'install');
      // Check/download errors are handled by their owning promise, once.
    });
    updater.on('download-progress', progress => {
      if (state.status !== 'downloading') return;
      const number = n => Number.isFinite(n) ? Math.max(0, n) : 0;
      set('downloading', { percent: Math.min(100, number(progress.percent)), transferred: number(progress.transferred), total: number(progress.total), bytesPerSecond: number(progress.bytesPerSecond) });
    });
  }
  function run(task) {
    if (operation) return operation;
    operation = Promise.resolve().then(task).finally(() => { operation = null; });
    return operation;
  }
  function check({ background = false } = {}) {
    if (!updater || state.status === 'installing') return Promise.resolve(snapshot());
    // Leave downloaded installers and actionable download/install errors alone.
    if (background && (operation || state.status === 'ready' ||
        (state.status === 'error' && state.phase !== 'check'))) return Promise.resolve(snapshot());
    reportCheckError = !background;
    return run(async () => {
      const previous = snapshot();
      set('checking', { phase: 'check' });
      try {
        beforeCheck();
        const result = await updater.checkForUpdates();
        if (!result?.updateInfo || !semver.valid(result.updateInfo.version)) throw new Error('Die Update-Quelle hat keine gültige Versionsinformation geliefert.');
        const info = result.updateInfo;
        const checkedAt = new Date().toISOString();
        if (!semver.gt(info.version, version)) return set('current', { latest: info.version, releaseDate: null, checkedAt, percent: 0 });
        return set(downloaded === info.version ? 'ready' : 'available', { latest: info.version, releaseDate: info.releaseDate || null, checkedAt, percent: downloaded === info.version ? 100 : 0 });
      } catch (error) {
        if (!reportCheckError) return set(previous.status, { phase: previous.phase, message: previous.message });
        // An offline recheck must not discard an already verified installer.
        if (previous.status === 'ready') return set('ready', { message: 'Die erneute Prüfung war nicht möglich. Das geladene Update ist weiterhin verfügbar.' });
        return fail(error, 'check');
      }
    });
  }
  function download() {
    if (!updater || state.status === 'installing') return Promise.resolve(snapshot());
    if (operation) return operation;
    if (!(state.status === 'available' || (state.status === 'error' && state.phase === 'download'))) return Promise.resolve(snapshot());
    return run(async () => {
      const target = state.latest;
      set('downloading', { phase: 'download', percent: 0, transferred: 0, total: 0, bytesPerSecond: 0 });
      try {
        const files = await updater.downloadUpdate();
        if (!Array.isArray(files) || !files.length) throw new Error('Der Download wurde nicht abgeschlossen.');
        downloaded = target;
        return set('ready', { percent: 100 });
      } catch (error) { return fail(error, 'download'); }
    });
  }
  function installUpdate() {
    if (!updater || operation || state.status !== 'ready' || downloaded !== state.latest || !canInstall()) return false;
    set('installing');
    try { install(); return true; }
    catch (error) { fail(error, 'install'); return false; }
  }
  return { snapshot, check, download, install: installUpdate };
};
