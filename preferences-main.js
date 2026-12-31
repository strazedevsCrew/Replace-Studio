const { readFileSync } = require('fs');
const path = require('path');
const { gitExecutable } = require('./git-executable');
module.exports = function({ app, ipcMain, dialog, shell, globalShortcut, toggleMini, getUpdater, spawn }) {
  const fs = require('fs/promises');
  const file = path.join(app.getPath('userData'), 'preferences.json');
  let prefs = {};
  try { prefs = JSON.parse(readFileSync(file, 'utf8')); } catch {}
  let queue = Promise.resolve();
  ipcMain.handle('preferences:initial-project', () => process.env.REPLACE_STUDIO_OPEN_PROJECT ?? process.env.PROGRAMMER_OPEN_PROJECT ?? null);
  ipcMain.handle('preferences:initial-editor', () => {
    let folders = [];
    try { folders = JSON.parse(process.env.REPLACE_STUDIO_OPEN_WORKSPACE || '[]'); } catch {}
    return { file: process.env.REPLACE_STUDIO_OPEN_FILE || '', folders };
  });
  function configureUpdater() {
    const updater = getUpdater(); if (!updater) return;
    if (prefs.updateUrl) updater.setFeedURL({ provider: 'generic', url: prefs.updateUrl });
      else {
        const { GitHubProvider } = require('electron-updater/out/providers/GitHubProvider');
        class FreshGitHubProvider extends GitHubProvider {
          httpRequest(url, headers, cancellationToken) {
            // GitHub's Atom feed and latest redirect can otherwise lag behind a release.
            const freshUrl = new URL(url);
            freshUrl.searchParams.set('nexcode_check', require('crypto').randomUUID());
            return super.httpRequest(freshUrl, { ...headers, 'Cache-Control': 'no-cache', Pragma: 'no-cache' }, cancellationToken);
          }
        }
        updater.setFeedURL({ provider: 'custom', updateProvider: FreshGitHubProvider, owner: 'strazedevsCrew', repo: 'Replace-Studio' });
      }
    updater.allowPrerelease = prefs.updateChannel === 'beta'; updater.channel = prefs.updateChannel || 'latest';
    updater.allowDowngrade = false;
  }
  ipcMain.handle('preferences:save', (_event, next) => {
    const task = async () => {
      if (!next || typeof next !== 'object' || JSON.stringify(next).length > 200000) throw new Error('Ungültige Einstellungen');
      if (next.updateUrl && new URL(next.updateUrl).protocol !== 'https:') throw new Error('Update-Adresse muss HTTPS verwenden.');
      const oldShortcut = prefs.miniShortcut || 'Control+Alt+Y', nextShortcut = next.miniShortcut || 'Control+Alt+Y';
      if (oldShortcut !== nextShortcut && !globalShortcut.register(nextShortcut, toggleMini)) throw new Error('Globales Kürzel ist ungültig oder bereits belegt.');
      try { await fs.mkdir(path.dirname(file), { recursive: true }); await fs.writeFile(file + '.tmp', JSON.stringify(next), 'utf8'); await fs.rename(file + '.tmp', file); }
      catch (error) { if (oldShortcut !== nextShortcut) globalShortcut.unregister(nextShortcut); throw error; }
      if (oldShortcut !== nextShortcut) globalShortcut.unregister(oldShortcut);
      prefs = next; configureUpdater(); return true;
    };
    queue = queue.catch(() => {}).then(task); return queue;
  });
  ipcMain.handle('preferences:confirm', async (event, message) => {
    const { BrowserWindow } = require('electron');
    const result = await dialog.showMessageBox(BrowserWindow.fromWebContents(event.sender), { type: 'question', message: String(message), buttons: ['Abbrechen', 'Bestätigen'], defaultId: 0, cancelId: 0 });
    return result.response === 1;
  });
  ipcMain.handle('preferences:action', async (event, action, directory, profile, filename, folders) => {
    if (action === 'new-window') {
      if (profile !== undefined && (typeof profile !== 'string' || !profile.trim() || profile.length > 100)) throw new Error('Ungültiger Profilname');
      const env = { ...process.env, REPLACE_STUDIO_OPEN_PROJECT: directory ? path.resolve(directory) : '' };
      const relative = typeof filename === 'string' ? path.normalize(filename).split(path.sep).join('/') : '';
      env.REPLACE_STUDIO_OPEN_FILE = relative && !path.isAbsolute(relative) && relative !== '..' && !relative.startsWith('../') ? relative : '';
      env.REPLACE_STUDIO_OPEN_WORKSPACE = Array.isArray(folders) ? JSON.stringify(folders.filter(folder => typeof folder === 'string' && path.isAbsolute(folder)).slice(0, 100)) : '[]';
      if (profile !== undefined) env.REPLACE_STUDIO_PROFILE = profile.trim();
      delete env.ELECTRON_RUN_AS_NODE;
      const child = spawn(process.execPath, app.isPackaged ? [] : [app.getAppPath()], { env, detached: true, windowsHide: true, stdio: 'ignore' });
      await new Promise((resolve, reject) => { child.once('error', reject); child.once('spawn', resolve); });
      child.unref();
      return true;
    }
    if (action === 'cache') { await event.sender.session.clearCache(); return true; }
    if (action === 'log') { const log = path.join(app.getPath('userData'), 'replace-studio.log'); await fs.appendFile(log, new Date().toISOString() + ' Einstellungen geöffnet\n'); const error = await shell.openPath(log); if (error) throw new Error(error); return true; }
    if (action === 'plugins') { const folder = directory ? path.resolve(directory) : path.join(app.getPath('userData'), 'plugins'); await fs.mkdir(folder, { recursive: true }); const error = await shell.openPath(folder); if (error) throw new Error(error); return true; }
    throw new Error('Unbekannte Aktion');
  });
  function git(root, args) {
    return new Promise((resolve, reject) => {
      const child = spawn(gitExecutable(), ['-C', root, ...args], { windowsHide: true }); let output = '', errors = '';
      const timeout = setTimeout(() => { child.kill(); reject(new Error('Git-Zeitlimit überschritten')); }, 20000);
      child.stdout.on('data', d => output += d); child.stderr.on('data', d => errors += d);
      child.on('error', error => { clearTimeout(timeout); reject(error); });
      child.on('close', code => { clearTimeout(timeout); code === 0 ? resolve(output) : reject(new Error(errors || 'Git fehlgeschlagen')); });
    });
  }
  ipcMain.handle('preferences:git', async (_event, root, action) => {
    if (typeof root !== 'string' || !path.isAbsolute(root)) throw new Error('Kein Projekt geöffnet');
    if (action === 'identity') { if (prefs.gitName) await git(root,['config','--local','user.name',prefs.gitName]); if (prefs.gitEmail) await git(root,['config','--local','user.email',prefs.gitEmail]); return true; }
    if (action === 'fetch') { await git(root,['fetch','--all','--prune']); return true; }
    if (action === 'status') return git(root,['status','--porcelain','--untracked-files=normal']);
    if (action === 'suggest') { const names = (await git(root,['diff','--name-only'])).trim().split('\n').filter(Boolean); return names.length ? 'Aktualisiere ' + names.slice(0,3).join(', ') + (names.length > 3 ? ' und weitere Dateien' : '') : 'Projekt aktualisieren'; }
    throw new Error('Unbekannte Git-Aktion');
  });
  return { get: () => prefs, configureUpdater };
};
