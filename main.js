require('./stdio-guard');
const { app, BrowserWindow, ipcMain, dialog, shell, Notification, globalShortcut, clipboard, nativeImage } = require('electron');
const path = require('path'), os = require('os'), fs = require('fs/promises'), crypto = require('crypto');
const { existsSync, cpSync, renameSync, rmSync } = require('fs');
const { spawn } = require('child_process');
const githubConnection = require('./github-connection').createConnection();
ipcMain.handle('github:state', (_event, refresh) => refresh ? githubConnection.check() : githubConnection.snapshot());
ipcMain.handle('github:login', () => githubConnection.login());
ipcMain.handle('github:cancel', () => githubConnection.cancel());
ipcMain.handle('github:setup-git', () => githubConnection.setupGit());
app.on('before-quit', () => githubConnection.cancel());
const readTokenUsage = require('./token-usage').createTokenReader();

// Keep existing projects, chats, and Discord settings after the app is renamed.
const previousUserData = ['Programmer', 'Prgrammer', 'Yekeez']
  .map(name => path.join(app.getPath('appData'), name))
  .find(directory => existsSync(directory));
const profile = process.env.REPLACE_STUDIO_PROFILE;
// Keep the existing profile path so chats, templates and settings survive the rename.
const baseUserData = path.join(app.getPath('appData'), 'Replace Studio');
const currentUserData = profile ? path.join(baseUserData, 'profiles', crypto.createHash('sha256').update(profile).digest('hex')) : baseUserData;
app.setName('Code Studio');
app.setPath('userData', currentUserData);
if (!profile && previousUserData && !existsSync(currentUserData)) {
  const migrationPath = currentUserData + '-migration';
  try {
    rmSync(migrationPath, { recursive: true, force: true });
    cpSync(previousUserData, migrationPath, { recursive: true });
    renameSync(migrationPath, currentUserData);
  }
  catch (error) {
    rmSync(migrationPath, { recursive: true, force: true });
    app.setPath('userData', previousUserData);
  }
}
const DiscordRPC = require('discord-rpc');
// Stable profile storage survives replacement of the application directory.
let templateWrites = Promise.resolve();
ipcMain.handle('templates:load', async () => {
  await templateWrites;
  try { return JSON.parse(await fs.readFile(path.join(app.getPath('userData'), 'prompt-templates.json'), 'utf8')); }
  catch (error) { if (error.code === 'ENOENT') return null; throw error; }
});
ipcMain.handle('templates:save', (_event, items) => {
  if (!Array.isArray(items) || items.length > 2000 || items.some(t => !t || typeof t.id !== 'string' || typeof t.name !== 'string' || typeof t.text !== 'string' || t.name.length > 100 || t.text.length > 100000)) throw new Error('Ungültige Vorlagen');
  const content = JSON.stringify(items, null, 2);
  const write = templateWrites.then(async () => {
    const file = path.join(app.getPath('userData'), 'prompt-templates.json');
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file + '.tmp', content, 'utf8');
    await fs.rename(file + '.tmp', file);
    return true;
  });
  templateWrites = write.catch(() => {});
  return write;
});
const prettier = require('prettier');
const formatPlugins = [
  require('prettier/plugins/babel'), require('prettier/plugins/estree'),
  require('prettier/plugins/typescript'), require('prettier/plugins/html'),
  require('prettier/plugins/postcss'), require('prettier/plugins/markdown'),
  require('prettier/plugins/yaml')
];
const formatParsers = { js: 'babel', mjs: 'babel', cjs: 'babel', jsx: 'babel', ts: 'typescript', tsx: 'typescript', json: 'json', jsonc: 'jsonc', html: 'html', htm: 'html', css: 'css', scss: 'scss', md: 'markdown', markdown: 'markdown', yml: 'yaml', yaml: 'yaml' };
ipcMain.handle('editor:format', async (_event, { path: filePath, source }) => {
  if (typeof source !== 'string' || source.length > 1000000) throw new Error('Datei ist zu groß zum Formatieren.');
  const ext = String(filePath || '').split('.').pop().toLowerCase();
  const parser = formatParsers[ext];
  if (!parser) throw new Error('Für diesen Dateityp ist keine Formatierung verfügbar.');
  return prettier.format(source, { parser, plugins: formatPlugins, tabWidth: preferences.get().indent === '4' ? 4 : 2, useTabs: preferences.get().indent === 'tab', singleQuote: ['js', 'mjs', 'cjs', 'jsx', 'ts', 'tsx'].includes(ext) });
});

// GUI-Apps auf Mac/Linux kennen oft den PATH des Terminals nicht – häufige Orte ergänzen
if (process.platform !== 'win32') {
  const h = os.homedir();
  process.env.PATH = [process.env.PATH, '/usr/local/bin', '/opt/homebrew/bin', h + '/.npm-global/bin', h + '/.local/bin'].join(':');
}

let win, miniWin, proc = null, tproc = null;
require('./dictation')(ipcMain, () => win);
let restartRequested = false;
const preferences = require('./preferences-main')({ app, ipcMain, dialog, shell, globalShortcut, toggleMini, spawn, getUpdater: () => updater });

async function hideWindowsWindowOutline(window) {
  const handle = window.getNativeWindowHandle();
  const hwnd = handle.length === 8 ? handle.readBigUInt64LE() : handle.readUInt32LE();
  // DWMWA_BORDER_COLOR with DWMWA_COLOR_NONE preserves corner rounding and resize hit targets.
  const script = `
    $ErrorActionPreference = 'Stop'
    Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class WindowOutline {
  [DllImport("user32.dll")]
  private static extern uint GetWindowThreadProcessId(IntPtr hwnd, out uint processId);

  [DllImport("dwmapi.dll")]
  private static extern int DwmSetWindowAttribute(IntPtr hwnd, int attribute, ref uint value, int size);

  public static void Hide(long handle, uint owner) {
    var hwnd = new IntPtr(handle);
    uint processId;
    if (GetWindowThreadProcessId(hwnd, out processId) == 0 || processId != owner) return;
    const int borderColor = 34;
    uint noColor = 0xFFFFFFFE;
    Marshal.ThrowExceptionForHR(DwmSetWindowAttribute(hwnd, borderColor, ref noColor, sizeof(uint)));
  }
}
'@
    [WindowOutline]::Hide(${hwnd}, ${process.pid})`;
  await new Promise(resolve => {
    const powershell = path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');
    const child = spawn(powershell, ['-NoProfile', '-NonInteractive', '-EncodedCommand', Buffer.from(script, 'utf16le').toString('base64')], {
      windowsHide: true, stdio: 'ignore', timeout: 2500
    });
    child.once('error', resolve);
    child.once('close', resolve);
  });
}

function createWindow() {
  const supportsBorderColor = process.platform === 'win32' && Number(os.release().split('.')[2]) >= 22000;
  win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 760, minHeight: 480, backgroundColor: '#080808', title: 'Code Studio',
    icon: path.join(__dirname, 'build', 'icon-windows.ico'),
    frame: preferences.get().windowStyle === 'native',
    show: false,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  if (process.platform !== 'darwin') win.removeMenu();
  // Native drag regions swallow DOM pointer events. Observe caption presses
  // without intercepting Windows' normal move/double-click handling.
  if (process.platform === 'win32') win.hookWindowMessage(0x00A1, wParam => {
    if (wParam.readUInt32LE(0) === 2) win.webContents.send('window:caption-press');
  });
  const emitWindowState = () => win.webContents.send('window:state', { maximized: win.isMaximized() });
  win.on('maximize', emitWindowState);
  win.on('unmaximize', emitWindowState);
  win.webContents.on('will-prevent-unload', event => {
    const choice = dialog.showMessageBoxSync(win, {
      type: 'question', message: 'Ungespeicherte Textdateien verwerfen?',
      buttons: ['Abbrechen', 'Verwerfen'], defaultId: 0, cancelId: 0
    });
    if (choice === 1) event.preventDefault();
    else restartRequested = false;
  });
  win.on('close', event => {
    if (!preferences.get().confirmClose || installingUpdate) return;
    const choice = dialog.showMessageBoxSync(win, {
      type: 'question',
      message: restartRequested ? 'Code Studio wirklich neu starten?' : 'Code Studio wirklich schließen?',
      buttons: ['Abbrechen', restartRequested ? 'Neu starten' : 'Schließen'],
      defaultId: 0, cancelId: 0
    });
    if (choice === 1) return;
    restartRequested = false;
    event.preventDefault();
  });
  const window = win;
  const outlineReady = supportsBorderColor ? hideWindowsWindowOutline(window) : Promise.resolve();
  window.once('ready-to-show', async () => {
    await outlineReady;
    if (!window.isDestroyed()) window.show();
  });
  window.loadFile('index.html');
}
ipcMain.handle('window:state', event => ({ maximized: BrowserWindow.fromWebContents(event.sender)?.isMaximized() || false }));
ipcMain.handle('window:action', (event, action) => {
  const target = BrowserWindow.fromWebContents(event.sender);
  if (!target || target !== win) return;
  if (action === 'minimize') target.minimize();
  else if (action === 'maximize') target.isMaximized() ? target.unmaximize() : target.maximize();
  else if (action === 'close') target.close();
  else if (action === 'quit') app.quit();
  else if (action === 'restart' && !restartRequested && !installingUpdate) {
    restartRequested = true;
    app.quit();
  }
  else if (action === 'fullscreen') target.setFullScreen(!target.isFullScreen());
  else if (action === 'devtools') target.webContents.toggleDevTools();
});
function toggleMini() {
  if (miniWin && !miniWin.isDestroyed()) {
    if (miniWin.isVisible() && miniWin.isFocused()) miniWin.hide();
    else { miniWin.show(); miniWin.focus(); miniWin.webContents.send('mini:focus'); }
    return;
  }
  miniWin = new BrowserWindow({
    width: 420, height: 510, minWidth: 340, minHeight: 340, title: 'Code Studio Mini-Chat',
    backgroundColor: '#202020', alwaysOnTop: true, autoHideMenuBar: true,
    icon: path.join(__dirname, 'build', 'icon-windows.ico'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  miniWin.loadFile('mini.html');
  miniWin.on('closed', () => { miniWin = null; });
}
app.whenReady().then(() => {
  const permissions = require('electron').session.defaultSession;
  const editor = page => page && page === win?.webContents &&
    page.getURL().split('#')[0] === require('url').pathToFileURL(path.join(__dirname, 'index.html')).href;
  permissions.setPermissionCheckHandler((page, permission, origin, details) =>
    !!editor(page) && permission === 'media' && details.mediaType === 'audio');
  permissions.setPermissionRequestHandler((page, permission, callback, details) =>
    callback(!!editor(page) && details.isMainFrame && permission === 'media' &&
      details.mediaTypes?.length === 1 && details.mediaTypes[0] === 'audio'));
  createWindow(); initUpdates(); initDiscord(); globalShortcut.register(preferences.get().miniShortcut || 'Control+Alt+Y', toggleMini);
});
app.on('window-all-closed', () => { if (!installingUpdate) app.quit(); });
app.on('will-quit', () => {
  globalShortcut.unregisterAll();
  // Schedule the relaunch only after the windows have accepted the quit.
  if (restartRequested) app.relaunch();
});

// Discord Rich Presence uses the local Discord desktop client. Only the app ID is stored.
let discordSettings = { enabled: false, clientId: '' };
let discordClient = null, discordConnecting = false, discordConnected = false, discordError = '';
let discordLoaded = null;
const discordSettingsPath = () => path.join(app.getPath('userData'), 'discord-presence.json');
function discordState() { return { ...discordSettings, connected: discordConnected, connecting: discordConnecting, error: discordError }; }
function emitDiscordState() {
  if (win && !win.isDestroyed()) win.webContents.send('discord:state', discordState());
}
async function loadDiscordSettings() {
  if (!discordLoaded) discordLoaded = fs.readFile(discordSettingsPath(), 'utf8').then(raw => {
    const saved = JSON.parse(raw);
    if (/^\d{17,20}$/.test(saved.clientId || '')) discordSettings = { enabled: !!saved.enabled, clientId: saved.clientId };
  }).catch(() => {});
  await discordLoaded;
}
async function closeDiscord() {
  const old = discordClient;
  discordClient = null;
  discordConnected = false;
  discordConnecting = false;
  if (old) try { await old.destroy(); } catch (_) {}
  emitDiscordState();
}
async function connectDiscord() {
  if (!discordSettings.enabled || !discordSettings.clientId || discordClient || discordConnecting) return discordState();
  discordConnecting = true;
  discordError = '';
  emitDiscordState();
  const client = new DiscordRPC.Client({ transport: 'ipc' });
  discordClient = client;
  client.on('disconnected', () => {
    if (discordClient !== client) return;
    discordClient = null;
    discordConnected = false;
    discordConnecting = false;
    discordError = 'Discord ist nicht erreichbar. Verbindung wird erneut versucht.';
    emitDiscordState();
  });
  try {
    await client.login({ clientId: discordSettings.clientId });
    if (discordClient !== client) return discordState();
    await client.setActivity({ details: 'Entwickelt mit Code Studio', state: 'Im Code-Editor', startTimestamp: new Date(), instance: false });
    if (discordClient !== client) return discordState();
    discordConnected = true;
    discordError = '';
  } catch (error) {
    if (discordClient === client) {
      discordClient = null;
      discordConnected = false;
      discordError = 'Discord Desktop nicht erreichbar oder Application ID ungültig';
      client.destroy().catch(() => {});
    }
  } finally {
    discordConnecting = false;
    emitDiscordState();
  }
  return discordState();
}
async function initDiscord() {
  await loadDiscordSettings();
  if (discordSettings.enabled) connectDiscord();
  setInterval(() => { if (discordSettings.enabled && !discordClient && !discordConnecting) connectDiscord(); }, 15000).unref();
}
ipcMain.handle('discord:state', async () => { await loadDiscordSettings(); return discordState(); });
ipcMain.handle('discord:configure', async (_event, options) => {
  await loadDiscordSettings();
  const clientId = String(options?.clientId || '').trim();
  if (!/^\d{17,20}$/.test(clientId)) throw new Error('Ungültige Discord Application ID');
  await closeDiscord();
  discordSettings = { enabled: !!options.enabled, clientId };
  discordError = '';
  await fs.writeFile(discordSettingsPath(), JSON.stringify(discordSettings), 'utf8');
  emitDiscordState();
  if (discordSettings.enabled) return connectDiscord();
  return discordState();
});
app.on('before-quit', () => { if (discordClient) discordClient.destroy().catch(() => {}); });
ipcMain.handle('mini:send', (_e, prompt) => {
  if (!win || win.isDestroyed()) throw new Error('Das Hauptfenster ist nicht verfügbar.');
  if (typeof prompt !== 'string' || !prompt.trim() || prompt.length > 20000) throw new Error('Ungültige Nachricht.');
  win.webContents.send('mini:send', prompt.trim());
  return true;
});
ipcMain.handle('mini:state', () => ({ project: win && !win.isDestroyed() ? win.webContents.getTitle() : 'Code Studio' }));
ipcMain.on('mini:output', (_e, data) => {
  if (miniWin && !miniWin.isDestroyed()) miniWin.webContents.send('mini:output', data);
});

// Update lifecycle is owned by a separately testable service.
let updater = null;
let installingUpdate = false;
let updates = require('./update-service')({ version: app.getVersion() });
function initUpdates() {
  if (!app.isPackaged || !existsSync(path.join(process.resourcesPath, 'app-update.yml'))) return;
  updater = require('electron-updater').autoUpdater;
  updates = require('./update-service')({
    version: app.getVersion(), updater,
    beforeCheck: () => preferences.configureUpdater(),
    emit: state => { if (win && !win.isDestroyed()) win.webContents.send('update:state', state); },
    canInstall: () => !proc && !installingUpdate,
    install: () => {
      installingUpdate = true;
      setTimeout(() => {
        try { updater.quitAndInstall(true, true); }
        catch (error) { installingUpdate = false; updater.emit('error', error); }
      }, 350);
    }
  });
  updater.on('error', () => { installingUpdate = false; });
  const checkForUpdates = () => updates.check({ background: true });
  setTimeout(checkForUpdates, 5000).unref();
  setInterval(checkForUpdates, 60 * 60 * 1000).unref();
}
ipcMain.handle('update:state', () => updates.snapshot());
ipcMain.handle('update:check', () => updates.check());
ipcMain.handle('update:download', () => updates.download());
ipcMain.handle('update:install', () => updates.install());
// Acknowledgements live in userData, so they survive installer updates.
const releaseNotesPath = () => path.join(app.getPath('userData'), 'release-notes-seen.json');
ipcMain.handle('release-notes:get', async () => {
  const notes = require('./release-notes.json');
  if (notes.version !== app.getVersion()) return null;
  let seenVersion;
  try {
    const seen = JSON.parse(await fs.readFile(releaseNotesPath(), 'utf8'));
    seenVersion = seen.version;
  } catch (error) {
    if (error.code !== 'ENOENT' && !(error instanceof SyntaxError)) throw error;
  }
  const releases = require('./release-notes-utils').unreadReleases(require('./release-history.json'), notes, seenVersion);
  return releases.length ? { ...notes, releases } : null;
});
ipcMain.handle('release-notes:seen', async () => {
  await fs.mkdir(app.getPath('userData'), { recursive: true });
  const target = releaseNotesPath();
  await fs.writeFile(target + '.tmp', JSON.stringify({ version: app.getVersion() }), 'utf8');
  await fs.rename(target + '.tmp', target);
  return true;
});
ipcMain.handle('link:open', (_e, address) => {
  const url = new URL(address);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Nicht unterstützter Link');
  return shell.openExternal(url.href);
});
ipcMain.handle('editor:browse', async (event, address) => {
  if (BrowserWindow.fromWebContents(event.sender) !== win) return;
  const allowed = value => { try { return ['http:', 'https:'].includes(new URL(value).protocol); } catch { return false; } };
  if (!allowed(address)) throw new Error('Bitte eine HTTP- oder HTTPS-Adresse eingeben.');
  const browser = new BrowserWindow({
    width: 1060, height: 760, title: 'Code Studio – Browser', parent: win,
    webPreferences: { partition: 'replace-studio-browser', contextIsolation: true, sandbox: true, nodeIntegration: false }
  });
  const contents = browser.webContents;
  contents.session.setPermissionRequestHandler((_page, _permission, callback) => callback(false));
  contents.session.setPermissionCheckHandler(() => false);
  contents.setWindowOpenHandler(() => ({ action: 'deny' }));
  for (const name of ['will-navigate', 'will-redirect']) {
    contents.on(name, (navigation, url) => { if (!allowed(url)) navigation.preventDefault(); });
  }
  const { Menu } = require('electron');
  browser.setMenu(Menu.buildFromTemplate([{ label: 'Browser', submenu: [
    { label: 'Zurück', accelerator: 'Alt+Left', click: () => { if (contents.canGoBack()) contents.goBack(); } },
    { label: 'Vor', accelerator: 'Alt+Right', click: () => { if (contents.canGoForward()) contents.goForward(); } },
    { label: 'Neu laden', accelerator: 'Ctrl+R', role: 'reload' },
    { label: 'Schließen', role: 'close' }
  ] }]));
  try { await browser.loadURL(address); }
  catch (error) { if (!browser.isDestroyed()) browser.close(); throw error; }
});

const safe = (root, rel) => {
  const r = path.resolve(root), p = path.resolve(r, rel || '.');
  if (p !== r && !p.startsWith(r + path.sep)) throw new Error('Pfad außerhalb des Projekts');
  return p;
};
const IGN = new Set(['node_modules', '.git', 'dist', '.DS_Store', '__pycache__']);
let count = 0;
async function walk(abs, rel, d) {
  const out = []; let es;
  try { es = await fs.readdir(abs, { withFileTypes: true }); } catch { return out; }
  es.sort((a, b) => (b.isDirectory() - a.isDirectory()) || a.name.localeCompare(b.name));
  for (const e of es) {
    if (new Set(String(preferences.get().excluded ?? [...IGN].join(',')).split(',').map(s => s.trim())).has(e.name) || count++ > 4000) continue;
    const r = rel ? rel + '/' + e.name : e.name;
    if (e.isDirectory()) out.push({ name: e.name, path: r, dir: true, children: d < 6 ? await walk(path.join(abs, e.name), r, d + 1) : [] });
    else out.push({ name: e.name, path: r, dir: false });
  }
  return out;
}

ipcMain.handle('dlg:open', async (event, directory) => {
  const owner = BrowserWindow.fromWebContents(event.sender);
  if (!owner || owner.isDestroyed()) return null;
  const r = await dialog.showOpenDialog(owner, {
    title: 'Projektordner ausw\u00e4hlen',
    buttonLabel: 'Projekt \u00f6ffnen',
    ...(typeof directory === 'string' && path.isAbsolute(directory) ? { defaultPath: directory } : {}),
    properties: ['openDirectory', 'createDirectory']
  });
  return r.canceled ? null : r.filePaths[0];
});
ipcMain.handle('editor:file', async (event, action, directory, name) => {
  const owner = BrowserWindow.fromWebContents(event.sender);
  if (owner !== win) return null;
  const defaultPath = typeof directory === 'string' && path.isAbsolute(directory) ? directory : undefined;
  let filename;
  if (action === 'open') {
    const result = await dialog.showOpenDialog(owner, { title: 'Datei öffnen', defaultPath, properties: ['openFile'] });
    filename = result.filePaths[0];
  } else if (action === 'save' || action === 'create') {
    const result = await dialog.showSaveDialog(owner, {
      title: action === 'create' ? 'Neues Dokument' : 'Datei speichern unter',
      defaultPath: path.join(defaultPath || app.getPath('documents'), path.basename(name || 'Unbenannt.txt')),
      properties: ['createDirectory', 'showOverwriteConfirmation']
    });
    filename = result.filePath;
    if (filename && action === 'create') await fs.writeFile(filename, '', { flag: 'wx' });
  }
  return filename ? { directory: path.dirname(filename), name: path.basename(filename) } : null;
});
ipcMain.handle('editor:workspace', async (event, action, folders) => {
  const owner = BrowserWindow.fromWebContents(event.sender);
  if (owner !== win) return null;
  const filters = [{ name: 'Code Studio Arbeitsbereich', extensions: ['replace-workspace'] }];
  if (action === 'open') {
    const result = await dialog.showOpenDialog(owner, { filters, properties: ['openFile'] });
    if (result.canceled) return null;
    const filename = result.filePaths[0];
    if ((await fs.stat(filename)).size > 1024 * 1024) throw new Error('Arbeitsbereich ist zu groß.');
    const data = JSON.parse(await fs.readFile(filename, 'utf8'));
    if (data.version !== 1 || !Array.isArray(data.folders) || data.folders.length > 100 ||
      data.folders.some(folder => typeof folder !== 'string' || !folder)) throw new Error('Ungültiger Arbeitsbereich.');
    return [...new Set(data.folders.map(folder => path.resolve(path.dirname(filename), folder)))];
  }
  if (action !== 'save' || !Array.isArray(folders) || !folders.length || folders.length > 100 ||
    folders.some(folder => typeof folder !== 'string' || !path.isAbsolute(folder))) throw new Error('Ungültiger Arbeitsbereich.');
  const result = await dialog.showSaveDialog(owner, { filters, defaultPath: 'Arbeitsbereich.replace-workspace' });
  if (result.canceled) return false;
  const filename = result.filePath;
  const relative = folders.map(folder => path.relative(path.dirname(filename), folder) || '.');
  await fs.writeFile(filename, JSON.stringify({ version: 1, folders: relative }, null, 2) + '\n', 'utf8');
  return true;
});
ipcMain.handle('editor:expand-abbreviation', (_event, source, syntax, indent) => {
  if (typeof source !== 'string' || source.length > 600 || !['html', 'css', 'scss', 'jsx'].includes(syntax)) return null;
  const emmet = require('emmet');
  const type = ['css', 'scss'].includes(syntax) ? 'stylesheet' : 'markup';
  const abbreviation = emmet.extract(source, source.length, { type, lookAhead: false });
  if (!abbreviation) return null;
  // Limit multiplier size before expanding short inputs into very large documents.
  const repeats = abbreviation.abbreviation.match(/\*\d+/g) || [];
  if (repeats.reduce((size, repeat) => size * Number(repeat.slice(1)), 1) > 500) return null;
  const marker = '\u0000';
  const text = emmet.default(abbreviation.abbreviation, { syntax, type, options: {
    'output.indent': indent === 'tab' ? '\t' : indent === '4' ? '    ' : '  ',
    'output.field': (_index, placeholder) => marker + placeholder
  } });
  if (text === abbreviation.abbreviation) return null;
  return { start: abbreviation.start, text: text.replaceAll(marker, ''), cursor: text.indexOf(marker) };
});
ipcMain.handle('roblox:create', async event => {
  const owner = BrowserWindow.fromWebContents(event.sender);
  if (!owner || owner.isDestroyed()) return null;
  const result = await dialog.showOpenDialog(owner, {
    title: 'Speicherort für dein neues Roblox-Spiel',
    buttonLabel: 'Roblox-Projekt hier erstellen',
    properties: ['openDirectory', 'createDirectory']
  });
  if (result.canceled || !result.filePaths[0]) return null;
  return require('./roblox-project').createProject(result.filePaths[0]);
});
ipcMain.handle('dlg:context', async (_e, kind) => {
  if (!['files', 'folders'].includes(kind)) throw new Error('Ungültige Auswahl');
  const result = await dialog.showOpenDialog(win, {
    title: kind === 'folders' ? 'Ordner hinzufügen' : 'Dateien hinzufügen',
    properties: [kind === 'folders' ? 'openDirectory' : 'openFile', 'multiSelections']
  });
  return result.canceled ? [] : result.filePaths;
});
ipcMain.handle('fs:list', async (_e, root) => { count = 0; return walk(safe(root), '', 0); });
ipcMain.handle('fs:folder-icon', async (_e, root, rel = '') => {
  const folder = safe(root, rel);
  if (!(await fs.stat(folder)).isDirectory()) throw new Error('Kein Ordner');
  const image = await app.getFileIcon(folder, { size: 'large' });
  return image.toDataURL();
});
ipcMain.handle('fs:read-image', async (_e, root, rel) => {
  const types = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', bmp: 'image/bmp', ico: 'image/x-icon', avif: 'image/avif' };
  const mime = types[path.extname(rel).slice(1).toLowerCase()];
  if (!mime) throw new Error('Kein unterstütztes Bildformat');
  const p = safe(root, rel), st = await fs.stat(p);
  if (st.size > 32 * 1024 * 1024) throw new Error('Bild zu groß (über 32 MB)');
  return `data:${mime};base64,${(await fs.readFile(p)).toString('base64')}`;
});
const editorEncoding = () => ['utf8', 'utf16le', 'latin1'].includes(preferences.get().encoding) ? preferences.get().encoding : 'utf8';
async function readEditorText(p) {
  const st = await fs.stat(p);
  if (st.size > 2 * 1024 * 1024) throw new Error('Datei zu groß (über 2 MB)');
  const b = await fs.readFile(p);
  const encoding = editorEncoding();
  if (encoding !== 'utf16le' && b.includes(0)) throw new Error('Binärdatei – kann nicht angezeigt werden');
  return b.toString(encoding).replace(/^\uFEFF/, '');
}
async function writeEditorText(p, content) {
  if (preferences.get().eol === 'LF') content = content.replace(/\r\n/g, '\n');
  if (preferences.get().eol === 'CRLF') content = content.replace(/\r?\n/g, '\r\n');
  await fs.writeFile(p, content, editorEncoding()); return true;
}
ipcMain.handle('fs:read', (_e, root, rel) => readEditorText(safe(root, rel)));
ipcMain.handle('fs:write', async (_e, root, rel, content) => {
  const p = safe(root, rel);
  await fs.mkdir(path.dirname(p), { recursive: true });
  return writeEditorText(p, content);
});
ipcMain.handle('editor:replace-file', async (_e, root, rel, expected, content) => {
  if (typeof expected !== 'string' || typeof content !== 'string' || content.length > 8 * 1024 * 1024) throw new Error('Ersetzung ist zu groß.');
  const file = safe(root, rel), realRoot = await fs.realpath(root), realFile = await fs.realpath(file);
  safe(realRoot, path.relative(realRoot, realFile));
  if (!(await fs.lstat(file)).isFile() || await readEditorText(file) !== expected) return false;
  return writeEditorText(realFile, content);
});
ipcMain.handle('fs:mkdir', async (_e, root, rel) => { await fs.mkdir(safe(root, rel), { recursive: true }); return true; });
ipcMain.handle('fs:create', async (_e, root, rel, dir) => {
  const name = path.basename(rel);
  if (!name || name === '.' || name === '..' || /[\\/:*?"<>|]/.test(name) || /[. ]$/.test(name)) throw new Error('Ungültiger Name');
  const target = safe(root, rel);
  try {
    if (dir) await fs.mkdir(target);
    else await fs.writeFile(target, '', { encoding: 'utf8', flag: 'wx' });
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error('Dieser Name existiert bereits.');
    throw error;
  }
  return true;
});
ipcMain.handle('fs:rename', async (_e, root, a, b) => {
  const from = safe(root, a), to = safe(root, b);
  try { await fs.stat(to); throw new Error('Name existiert bereits'); } catch (e) { if (e.message === 'Name existiert bereits') throw e; }
  await fs.rename(from, to); return true;
});
ipcMain.handle('fs:trash', async (_e, root, rel) => { const target = safe(root, rel); if (target === safe(root)) throw new Error('Projektordner kann nicht gelöscht werden');
  if (preferences.get().trash === false) { const answer = await dialog.showMessageBox(win, { type: 'warning', message: 'Datei oder Ordner endgültig löschen?', detail: target, buttons: ['Abbrechen','Endgültig löschen'], defaultId: 0, cancelId: 0 }); if (answer.response !== 1) throw new Error('Löschen abgebrochen'); await fs.rm(target, { recursive: true }); } else await shell.trashItem(target); return true; });
ipcMain.handle('fs:copy', async (_e, root, paths, target) => {
  if (!Array.isArray(paths) || paths.length > 100) throw new Error('Zu viele Dateien');
  const dest = safe(root, target);
  if (!(await fs.stat(dest)).isDirectory()) throw new Error('Ziel ist kein Ordner');
  const results = [];
  for (const rel of paths) {
    const from = safe(root, rel), name = path.basename(from);
    let to = path.join(dest, name), i = 1;
    if (from === to || dest.startsWith(from + path.sep)) throw new Error('Ordner kann nicht in sich selbst kopiert werden');
    while (existsSync(to)) { const ext = path.extname(name), stem = name.slice(0, name.length - ext.length); to = path.join(dest, `${stem} Kopie${i > 1 ? ' ' + i : ''}${ext}`); i++; }
    await fs.cp(from, to, { recursive: true, errorOnExist: true });
    results.push(path.relative(safe(root), to).replace(/\\/g, '/'));
  }
  return results;
});
ipcMain.handle('app:notify', (_e, title, body) => {
  if (preferences.get().notifications === false || !win || win.isDestroyed() || (preferences.get().backgroundOnly !== false && win.isFocused()) || !Notification.isSupported()) return false;
  new Notification({ silent: !preferences.get().sound, title: String(title).slice(0, 80), body: String(body).slice(0, 180) }).show();
  return true;
});
const pendingSearches = new WeakMap();
ipcMain.handle('fs:search', async ({ sender }, root, q, cs, sidebar) => {
  const request = {};
  if (sidebar) pendingSearches.set(sender, request);
  if (!q) return [];
  const canceled = () => sidebar && pendingSearches.get(sender) !== request;
  const res = [], needle = cs ? q : q.toLowerCase(), norm = s => cs ? s : s.toLowerCase();
  const excluded = new Set(String(preferences.get().excluded ?? [...IGN].join(',')).split(',').map(s => s.trim()));
  const encoding = editorEncoding();
  async function readCandidate(p) {
    try {
      const st = await fs.stat(p);
      if (canceled() || st.size > 1024 * 1024) return;
      return await fs.readFile(p);
    } catch { return; }
  }
  async function go(abs, rel, d) {
    let es; try { es = await fs.readdir(abs, { withFileTypes: true }); } catch { return; }
    // Prefetch adjacent files while preserving traversal and result order.
    const reads = new Map();
    for (let i = 0; i < es.length; i++) {
      const e = es[i];
      if (res.length >= 300 || canceled()) return;
      if (excluded.has(e.name)) continue;
      const r = rel ? rel + '/' + e.name : e.name, p = path.join(abs, e.name);
      if (e.isDirectory()) { if (d < 8) await go(p, r, d + 1); continue; }
      if (!e.isFile()) continue;
      if (norm(e.name).includes(needle)) res.push({ path: r, line: 0, text: '(Dateiname)' });
      if (res.length >= 300) return;
      for (let j = i; j < Math.min(i + 8, es.length) && !es[j].isDirectory(); j++) {
        if (!reads.has(j) && es[j].isFile() && !excluded.has(es[j].name))
          reads.set(j, readCandidate(path.join(abs, es[j].name)));
      }
      const b = await reads.get(i);
      reads.delete(i);
      if (canceled()) return;
      if (!b || (encoding !== 'utf16le' && b.includes(0))) continue;
      const content = b.toString(encoding).replace(/^\uFEFF/, '');
      if (!norm(content).includes(needle)) continue;
      const ls = content.split('\n');
      for (let i = 0; i < ls.length && res.length < 300; i++) {
        const normalized = norm(ls[i]);
        let hit = normalized.indexOf(needle);
        while (hit !== -1 && res.length < 300) {
          const start = Math.max(0, hit - 55);
          res.push({ path: r, line: i + 1, column: hit, query: q, text: (start ? '…' : '') + ls[i].slice(start, hit + Math.max(needle.length, 105)).trim() + (ls[i].length > hit + Math.max(needle.length, 105) ? '…' : '') });
          hit = normalized.indexOf(needle, hit + needle.length);
        }
      }
    }
  }
  await go(safe(root), '', 0); return res;
});

// ---- Änderungen von Codex erkennen und rückgängig machen ----
let backup = null;
async function snapshot(root, withContent) {
  const meta = new Map(), files = new Map(); let total = 0, n = 0;
  const deadline = Date.now() + 4000;
  async function go(abs, rel, d) {
    let es; try { es = await fs.readdir(abs, { withFileTypes: true }); } catch { return; }
    for (const e of es) {
      if (Date.now() > deadline || meta.size >= 10000) throw new Error('Projektvergleich überschreitet das Zeit- oder Dateilimit');
      if (IGN.has(e.name)) continue;
      const r = rel ? rel + '/' + e.name : e.name, p = path.join(abs, e.name);
      if (e.isDirectory()) { if (d < 10) await go(p, r, d + 1); continue; }
      let st; try { st = await fs.stat(p); } catch { continue; }
      meta.set(r, st.mtimeMs + ':' + st.size);
      if (withContent && st.size <= 300 * 1024 && n < 1500 && total < 30 * 1024 * 1024) {
        try { files.set(r, await fs.readFile(p)); total += st.size; n++; } catch { }
      }
    }
  }
  await go(safe(root), '', 0); return { meta, files };
}
function compare(now) {
  const out = [];
  for (const [r, m] of now.meta) { if (!backup.meta.has(r)) out.push({ path: r, status: 'new' }); else if (backup.meta.get(r) !== m) out.push({ path: r, status: 'changed' }); }
  for (const r of backup.meta.keys()) if (!now.meta.has(r)) out.push({ path: r, status: 'deleted' });
  return out.slice(0, 200);
}
ipcMain.handle('run:snap', async (_e, root) => { backup = null; const s = await snapshot(root, true); backup = { root, ...s }; return true; });
ipcMain.handle('run:diff', async (_e, root) => backup && backup.root === root ? compare(await snapshot(root, false)) : []);
ipcMain.handle('run:undo', async (_e, root) => {
  if (!backup || backup.root !== root) return { restored: 0, skipped: 0 };
  const list = compare(await snapshot(root, false)); let restored = 0, skipped = 0;
  for (const c of list) {
    try {
      const p = safe(root, c.path);
      if (c.status === 'new') { await shell.trashItem(p); restored++; }
      else if (backup.files.has(c.path)) { await fs.mkdir(path.dirname(p), { recursive: true }); await fs.writeFile(p, backup.files.get(c.path)); restored++; }
      else skipped++;
    } catch { skipped++; }
  }
  return { restored, skipped };
});

// ---- Terminal (einzelne Befehle) ----
function killTree(p) {
  if (!p?.pid) return;
  if (process.platform === 'win32') {
    const killer = spawn('taskkill', ['/pid', String(p.pid), '/T', '/F'], { windowsHide: true });
    killer.on('error', () => {});
  } else p.kill();
}
function runTerminal(event, executable, args, cwd) {
  return new Promise(resolve => {
    if (tproc) return resolve({ code: -1 });
    const child = spawn(executable, args, { cwd, windowsHide: true, env: process.env });
    tproc = child;
    const out = data => { if (!event.sender.isDestroyed()) event.sender.send('term:out', data.toString()); };
    child.stdout.on('data', out);
    child.stderr.on('data', out);
    child.on('error', error => out(String(error)));
    child.on('close', code => { if (tproc === child) tproc = null; resolve({ code: code ?? -1 }); });
  });
}
ipcMain.handle('term:run', (event, { root, cmd }) => {
  safe(root);
  const shellChoice = preferences.get().shell || 'powershell';
  const executable = shellChoice === 'bash' ? 'bash' : shellChoice === 'cmd' ? (process.env.ComSpec || 'cmd.exe') : 'powershell.exe';
  const args = shellChoice === 'bash' ? ['-lc',cmd] : shellChoice === 'cmd' ? ['/d','/s','/c',cmd] : ['-NoProfile','-Command',cmd];
  const configured = preferences.get().terminalDirectory;
  const cwd = configured ? path.resolve(root, configured) : root;
  if (preferences.get().restrictFolders !== false) safe(root, path.relative(root,cwd));
  return runTerminal(event, executable, args, cwd);
});
ipcMain.handle('term:run-file', (event, root, file, debug) => {
  const target = safe(root, file);
  if (!/\.(?:[cm]?js)$/i.test(target)) throw new Error('Ausführen wird für JavaScript-Dateien unterstützt.');
  const args = debug === true ? ['--inspect-brk=127.0.0.1:0', target] : [target];
  return runTerminal(event, 'node', args, root);
});
ipcMain.handle('term:kill', () => killTree(tproc));

// ---- Codex-CLI ----
const imageDir = () => path.join(app.getPath('userData'), 'chat-images');
const imageTypes = { png: 'image/png', jpg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp' };
function imageType(b) {
  if (b.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'))) return 'png';
  if (b.subarray(0, 3).equals(Buffer.from('ffd8ff', 'hex'))) return 'jpg';
  if (b.subarray(0, 6).toString('ascii').match(/^GIF8[79]a$/)) return 'gif';
  if (b.subarray(0, 4).toString('ascii') === 'RIFF' && b.subarray(8, 12).toString('ascii') === 'WEBP') return 'webp';
  return null;
}
function imagePath(id) {
  if (typeof id !== 'string' || !/^[a-f0-9]{32}\.(png|jpg|gif|webp)$/.test(id)) throw new Error('Ungültiger Bildanhang');
  return path.join(imageDir(), id);
}
async function saveChatImage(bytes) {
  const b = Buffer.from(bytes);
  if (!b.length || b.length > 10 * 1024 * 1024) throw new Error('Bilder dürfen höchstens 10 MB groß sein');
  const ext = imageType(b);
  if (!ext) throw new Error('Bitte ein PNG-, JPEG-, GIF- oder WebP-Bild wählen');
  await fs.mkdir(imageDir(), { recursive: true });
  const id = crypto.randomBytes(16).toString('hex') + '.' + ext;
  await fs.writeFile(imagePath(id), b, { flag: 'wx' });
  return id;
}
ipcMain.handle('image:save', async (_e, bytes) => saveChatImage(bytes));
ipcMain.handle('dlg:attachments', async () => {
  const result = await dialog.showOpenDialog(win, {
    title: 'Dateien und Bilder hinzufügen', properties: ['openFile', 'multiSelections']
  });
  if (result.canceled) return [];
  const items = [];
  for (const file of result.filePaths) {
    if (!/\.(png|jpe?g|gif|webp|bmp|avif|svg|ico|tiff?|heic)$/i.test(file)) { items.push({ path: file }); continue; }
    try {
      const stat = await fs.stat(file);
      if (stat.size > 10 * 1024 * 1024) throw new Error('Bilder dürfen höchstens 10 MB groß sein');
      let bytes = await fs.readFile(file);
      if (!imageType(bytes)) {
        const image = nativeImage.createFromBuffer(bytes);
        if (image.isEmpty()) throw new Error('Dieses Bildformat konnte nicht geöffnet werden');
        bytes = image.toPNG();
      }
      items.push({ path: file, imageId: await saveChatImage(bytes) });
    } catch (error) { items.push({ path: file, error: error.message }); }
  }
  return items;
});
ipcMain.handle('image:read', async (_e, id) => {
  const b = await fs.readFile(imagePath(id));
  return 'data:' + imageTypes[path.extname(id).slice(1)] + ';base64,' + b.toString('base64');
});
ipcMain.handle('image:copy', async (_e, id) => {
  const image = nativeImage.createFromBuffer(await fs.readFile(imagePath(id)));
  if (image.isEmpty()) throw new Error('Bild konnte nicht kopiert werden');
  clipboard.writeImage(image);
  return true;
});
ipcMain.handle('image:download', async (event, id) => {
  const source = imagePath(id);
  const result = await dialog.showSaveDialog(BrowserWindow.fromWebContents(event.sender), {
    title: 'Bildkopie speichern', defaultPath: path.join(app.getPath('downloads'), 'Bild.' + path.extname(id).slice(1))
  });
  if (result.canceled || !result.filePath) return false;
  await fs.copyFile(source, result.filePath);
  return true;
});
ipcMain.handle('chat:export', async (event, transcript) => {
  if (typeof transcript !== 'string' || !transcript.trim()) return false;
  const result = await dialog.showSaveDialog(BrowserWindow.fromWebContents(event.sender), {
    title: 'Chat zum Teilen speichern',
    defaultPath: 'Codex-Chat.md',
    filters: [{ name: 'Markdown', extensions: ['md'] }]
  });
  if (result.canceled || !result.filePath) return false;
  await fs.writeFile(result.filePath, transcript, 'utf8');
  return true;
});
ipcMain.handle('chat:copy', (_event, text) => {
  if (typeof text === 'string') clipboard.writeText(text);
});
function run(args, { cwd, input, sender, jsonEvents = false }) {
  return new Promise(res => {
    if (installingUpdate) return res({ code: -1, err: 'Das Update wird vorbereitet. Bitte warte auf den Neustart.' });
    if (proc) return res({ code: -1, err: 'Es läuft bereits ein Auftrag.' });
    let p;
    try { p = spawn('codex', args, { cwd: cwd || os.homedir(), shell: process.platform === 'win32', env: process.env, windowsHide: true }); }
    catch (e) { return res({ code: -1, err: String(e) }); }
    proc = p; let out = '', err = '', pending = '', lastMessage = '', inputError = '';
    let settled = false, completionTimer = null;
    const finish = (code, failure = '') => {
      if (settled) return;
      settled = true; clearTimeout(completionTimer);
      if (proc === p) proc = null;
      if (jsonEvents) { const tail = pending; pending = ''; eventLine(tail); out = lastMessage; }
      if (p.cancelRequested) return res({ code, out, cancelled: true });
      if (code !== 0 && /not recognized|not found|nicht erkannt/i.test(err + failure)) failure = 'NOT_FOUND';
      res({ code: inputError && code === 0 ? -1 : code, out, err: failure || err || inputError });
    };
    const completeSoon = code => {
      if (settled || completionTimer) return;
      // Descendants can retain the CLI pipes after the final event or process exit.
      completionTimer = setTimeout(() => { killTree(p); finish(code); }, 1500);
    };
    const send = (channel, data) => {
      if (!sender || sender.isDestroyed()) return;
      try { sender.send(channel, data); } catch { /* The window may close during a run. */ }
    };
    // A failed/terminated CLI can close stdin before the prompt is written.
    // Stream errors are separate from ChildProcess errors and must be handled.
    p.stdin.on('error', e => { inputError = String(e); });
    const eventLine = line => {
      if (!line.trim()) return;
      try {
        const event = JSON.parse(line);
        if (event.type === 'item.completed' && event.item?.type === 'agent_message') lastMessage = event.item.text || '';
        if (event.type === 'error' && event.message) err += event.message + '\n';
        if (event.type === 'item.started' || event.type === 'item.completed' || event.type === 'turn.completed') send('codex:activity', event);
        if (event.type === 'turn.completed' && lastMessage) send('codex:out', lastMessage);
        if (event.type === 'turn.completed') completeSoon(0);
        if (event.type === 'turn.failed') { err += (event.error?.message || 'Codex-Auftrag fehlgeschlagen') + '\n'; completeSoon(1); }
      } catch (e) { err += line + '\n'; }
    };
    p.stdout.on('data', d => {
      if (settled) return;
      if (!jsonEvents) { out += d; send('codex:out', d.toString()); return; }
      pending += d.toString();
      let end;
      while ((end = pending.indexOf('\n')) !== -1) { eventLine(pending.slice(0, end)); pending = pending.slice(end + 1); }
    });
    p.stderr.on('data', d => { if (settled) return; err = (err + d).slice(-64000); send('codex:log', d.toString()); });
    p.on('error', e => finish(-1, e.code === 'ENOENT' ? 'NOT_FOUND' : String(e)));
    p.on('exit', code => completeSoon(code));
    p.on('close', code => finish(code));
    p.finishCancelled = () => finish(-1);
    try { p.stdin.end(input == null ? undefined : input); }
    catch (e) { inputError = String(e); killTree(p); }
  });
}
ipcMain.handle('codex:check', async () => {
  try {
    const r = await run(['--version'], {});
    return r.code === 0 ? { ok: true, version: (r.out || '').trim() } : { ok: false, err: r.err || 'Codex konnte nicht gestartet werden.' };
  } catch (error) {
    return { ok: false, err: String(error.message || error) };
  }
});
ipcMain.handle('copilot:auth', (_, login) => require('./copilot').auth(login === true));
ipcMain.handle('claude:auth', (_, login) => require('./claude').auth(login === true));
ipcMain.handle('codex:login', async e => run(['login'], { sender: e.sender }));
ipcMain.handle('codex:run', async (e, { root, prompt, mode, effort, model, providerModel, fast, images = [] }) => {
  prompt += '\n\nVerwende im Antworttext keine Emojis. Nodus fügt eigene Icons automatisch ein. Bewahre Code und wörtliche Zitate unverändert.';
  if (proc) return { code: -1, err: 'Es läuft bereits ein Auftrag.' };
  let m = ['read-only', 'workspace-write', 'danger-full-access'].includes(mode) ? mode : 'read-only';
  if (preferences.get().restrictFolders !== false && m === 'danger-full-access') m = 'workspace-write';
  const eff = ['low', 'medium', 'high', 'ultra', 'persistent'].includes(effort) ? effort : 'medium';
  safe(root);
  if (model === 'claude-code' || model === 'copilot') {
    if (!Array.isArray(images) || images.length > 15) throw new Error('Höchstens 15 Bilder pro Nachricht');
    const attachments = [];
    for (const id of images) {
      const bytes = await fs.readFile(imagePath(id));
      attachments.push({ type: 'image', source: { type: 'base64',
        media_type: imageTypes[path.extname(id).slice(1)], data: bytes.toString('base64') } });
    }
    if (proc) return { code: -1, err: 'Es läuft bereits ein Auftrag.' };
    const run = model === 'copilot' ? require('./copilot').run : require('./claude');
    const job = run(root, prompt, preferences.get(), attachments, providerModel, eff);
    if (!job.child) return job.result;
    proc = job.child;
    try { return await job.result; }
    finally { if (proc === job.child) proc = null; }
  }
  const args = ['exec', ...(preferences.get().saveChats === false ? ['--ephemeral'] : []), '--json', '--skip-git-repo-check', '--sandbox', m, '-c', 'model_reasoning_effort=' + eff];
  if (model && /^[\w.\-:\/]+$/.test(model)) args.push('-m', model);
  if (fast === true) args.push('-c', 'service_tier="fast"');
  if (!Array.isArray(images) || images.length > 15) throw new Error('Höchstens 15 Bilder pro Nachricht');
  for (const id of images) {
    const p = imagePath(id); await fs.stat(p);
    args.push('--image', process.platform === 'win32' ? '"' + p + '"' : p);
  }
  // --image accepts multiple values, so terminate options before the stdin sentinel.
  args.push('--', '-');
  const minutes = Math.min(1440, Math.max(0, Number(preferences.get().maxDuration) || 0));
  const timeout = minutes ? setTimeout(() => { if (proc) { proc.cancelRequested = true; killTree(proc); } }, minutes * 60000) : null;
  try { return await run(args, { cwd: root, input: prompt, sender: e.sender, jsonEvents: true }); } finally { clearTimeout(timeout); }
});
ipcMain.handle('codex:cancel', async () => {
  if (!proc) return;
  const running = proc;
  running.cancelRequested = true;
  killTree(running);
  running.finishCancelled?.();
});

// ---- Anmeldestatus und Nutzungslimits ----
ipcMain.handle('codex:status', async () => {
  const r = await run(['login', 'status'], {});
  const text = ((r.out || '') + ' ' + (r.err || '')).replace(/\s+/g, ' ').trim();
  if (r.code === 0) return { loggedIn: true, text };
  if (/not logged|nicht angemeldet|not signed|logged out/i.test(text)) return { loggedIn: false, text };
  return { loggedIn: null, text };
});
ipcMain.handle('codex:logout', async () => run(['logout'], {}));
ipcMain.handle('codex:profile', async () => {
  const { account } = await codexAccountRequest('account/read', { refreshToken: false });
  if (account?.type !== 'chatgpt') return null;
  const profile = { email: account.email || '', name: '', picture: null, plan: typeof account.planType === 'string' ? account.planType : '' };
  // Codex account/read has no avatar field. Use identity metadata only when
  // supplied by the current login; never expose credentials to the renderer.
  try {
    const auth = JSON.parse(await fs.readFile(path.join(process.env.CODEX_HOME || path.join(os.homedir(), '.codex'), 'auth.json'), 'utf8'));
    const token = auth.tokens?.id_token;
    const claims = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString('utf8'));
    if (claims.email && account.email && claims.email !== account.email) return profile;
    profile.name = typeof claims.name === 'string' ? claims.name : '';
    if (typeof claims.picture === 'string' && claims.picture.startsWith('https://')) {
      const response = await fetch(claims.picture, { signal: AbortSignal.timeout(4000), redirect: 'error' });
      const mime = response.headers.get('content-type')?.split(';')[0];
      if (response.ok && ['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(mime)) {
        const chunks = []; let size = 0;
        for await (const chunk of response.body) {
          size += chunk.length;
          if (size > 2 * 1024 * 1024) { await response.body.cancel().catch(() => {}); break; }
          chunks.push(Buffer.from(chunk));
        }
        if (size <= 2 * 1024 * 1024) profile.picture = `data:${mime};base64,${Buffer.concat(chunks).toString('base64')}`;
      }
    }
  } catch { /* A login without profile metadata still has an account avatar. */ }
  return profile;
});
// Query the authenticated Codex app server for earned limit resets. Session logs
// contain usage percentages, but never the account's reset-credit balance.
function codexAccountRequest(method, params) {
  return new Promise((resolve, reject) => {
    const child = spawn('codex', ['app-server'], { cwd: os.homedir(), shell: process.platform === 'win32', env: process.env, windowsHide: true });
    let settled = false, pending = '';
    const finish = (error, result) => {
      if (settled) return;
      settled = true; clearTimeout(timer); killTree(child);
      error ? reject(error) : resolve(result);
    };
    const timer = setTimeout(() => finish(new Error('Codex-Kontoabfrage hat zu lange gedauert')), 12000);
    child.on('error', finish);
    child.stdin.on('error', finish);
    child.on('close', () => finish(new Error('Codex-Kontoabfrage wurde beendet')));
    child.stdout.on('data', chunk => {
      pending += chunk.toString();
      let end;
      while ((end = pending.indexOf('\n')) !== -1) {
        const line = pending.slice(0, end); pending = pending.slice(end + 1);
        let message; try { message = JSON.parse(line); } catch { continue; }
        if (message.id === 1) {
          if (message.error) return finish(new Error(message.error.message || 'Codex-Anmeldung fehlgeschlagen'));
          child.stdin.write(JSON.stringify({ id: 2, method, params }) + '\n');
        } else if (message.id === 2) {
          return message.error ? finish(new Error(message.error.message || 'Codex-Kontoabfrage fehlgeschlagen')) : finish(null, message.result);
        }
      }
    });
    child.stdin.write(JSON.stringify({ id: 1, method: 'initialize', params: { clientInfo: { name: 'replace-studio', title: 'Code Studio', version: app.getVersion() } } }) + '\n');
    child.stdin.write(JSON.stringify({ method: 'initialized', params: {} }) + '\n');
  });
}
ipcMain.handle('codex:reset', async () => {
  const limits = await codexAccountRequest('account/rateLimits/read', {});
  if (!(limits.rateLimits?.rateLimitResetCredits?.availableCount > 0)) return { outcome: 'noCredit' };
  const result = await codexAccountRequest('account/rateLimitResetCredit/consume', { idempotencyKey: crypto.randomUUID() });
  return { outcome: result.outcome };
});
async function recentSessions(dir, depth, out) {
  let es; try { es = await fs.readdir(dir, { withFileTypes: true }); } catch { return; }
  if (depth < 3) {
    for (const d of es.filter(e => e.isDirectory()).map(e => e.name).sort().reverse()) { if (out.length >= 8) return; await recentSessions(path.join(dir, d), depth + 1, out); }
  } else {
    for (const f of es.filter(e => e.name.endsWith('.jsonl')).map(e => e.name).sort().reverse()) { if (out.length >= 8) return; out.push(path.join(dir, f)); }
  }
}
ipcMain.handle('codex:usage', async () => {
  const tokens = await readTokenUsage(process.env.CODEX_HOME || path.join(os.homedir(), '.codex'));
  try {
    const account = (await codexAccountRequest('account/rateLimits/read', {})).rateLimits;
    if (account?.primary || account?.secondary) {
      const normalize = l => l ? { used_percent: l.usedPercent, window_minutes: l.windowDurationMins, resets_at: l.resetsAt } : null;
      return { ok: true, tokens, primary: normalize(account.primary), secondary: normalize(account.secondary), ts: Date.now(), resetCredits: account.rateLimitResetCredits?.availableCount ?? null };
    }
  } catch { /* Offline or older CLI: retain the session-log fallback. */ }
  try {
    const files = []; await recentSessions(path.join(os.homedir(), '.codex', 'sessions'), 0, files);
    for (const p of files) {
      const fh = await fs.open(p, 'r');
      try {
        const st = await fh.stat(), len = Math.min(st.size, 400000), buf = Buffer.alloc(len);
        await fh.read(buf, 0, len, st.size - len);
        const lines = buf.toString('utf8').split('\n');
        for (let i = lines.length - 1; i >= 0; i--) {
          if (!lines[i].includes('"rate_limits"')) continue;
          try {
            const o = JSON.parse(lines[i]), rl = (o.payload && o.payload.rate_limits) || o.rate_limits;
            if (rl && (rl.primary || rl.secondary)) {
              const data = { ok: true, primary: rl.primary || null, secondary: rl.secondary || null, ts: Date.parse(o.timestamp) || st.mtimeMs, resetCredits: null };
              if ([rl.primary, rl.secondary].some(l => l && Number(l.used_percent) >= 100)) {
                try {
                  const account = (await codexAccountRequest('account/rateLimits/read', {})).rateLimits;
                  data.resetCredits = account?.rateLimitResetCredits?.availableCount ?? null;
                  if (account?.primary) {
                    data.primary = { used_percent: account.primary.usedPercent, window_minutes: account.primary.windowDurationMins, resets_at: account.primary.resetsAt };
                    data.secondary = account.secondary ? { used_percent: account.secondary.usedPercent, window_minutes: account.secondary.windowDurationMins, resets_at: account.secondary.resetsAt } : null;
                    data.ts = Date.now();
                  }
                } catch { }
              }
              return { ...data, tokens };
            }
          } catch { }
        }
      } finally { await fh.close(); }
    }
  } catch { }
  return { ok: false, tokens };
});
