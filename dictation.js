const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { createInterface } = require('node:readline');

module.exports = function registerDictation(ipcMain, getWindow) {
  let active;
  ipcMain.handle('voice:stop', ({ sender }) => {
    if (active?.sender === sender) active.stop();
  });
  ipcMain.handle('voice:start', ({ sender, senderFrame }) => {
    if (sender !== getWindow()?.webContents || senderFrame !== sender.mainFrame || active) return false;
    if (process.platform !== 'win32') throw new Error('Das lokale Diktat benötigt Windows.');
    const script = fs.readFileSync(path.join(__dirname, 'dictation.ps1'), 'utf8');
    const exe = path.join(process.env.SystemRoot, 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');
    const child = spawn(exe, ['-NoProfile', '-NonInteractive', '-EncodedCommand', Buffer.from(script, 'utf16le').toString('base64')],
      { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] });
    let stopping = false, failed = false, timeout;
    const send = (type, value) => {
      if (!sender.isDestroyed() && active?.child === child) sender.send('voice:event', { type, value });
    };
    const stop = () => {
      if (stopping) return;
      stopping = true;
      clearTimeout(timeout);
      child.stdin.end('\n');
      timeout = setTimeout(() => child.kill(), 3200);
    };
    active = { child, sender, stop };
    timeout = setTimeout(() => { send('error', 'Die Spracherkennung reagiert nicht.'); stop(); }, 12000);
    sender.once('destroyed', stop);
    sender.once('render-process-gone', stop);
    sender.once('did-start-navigation', stop);
    child.stdin.on('error', () => {});
    child.on('error', error => { failed = true; send('error', error.message); });
    createInterface({ input: child.stdout }).on('line', line => {
      const [type, ...words] = line.split(' ');
      if (type === 'ready' && !stopping) clearTimeout(timeout);
      if (type === 'error') failed = true;
      send(type, words.join(' '));
    });
    child.once('close', code => {
      clearTimeout(timeout);
      for (const event of ['destroyed', 'render-process-gone', 'did-start-navigation']) sender.off(event, stop);
      if (code && !failed && !stopping) send('error', 'Windows konnte das Mikrofon nicht starten.');
      send('end');
      active = null;
    });
    return true;
  });
};
