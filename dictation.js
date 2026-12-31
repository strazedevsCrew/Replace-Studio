const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { createInterface } = require('node:readline');

module.exports = function registerDictation(ipcMain, getWindow) {
  let active;
  const allowed = ({ sender, senderFrame }) => sender === getWindow()?.webContents &&
    senderFrame === sender.mainFrame && !active && process.platform === 'win32';
  ipcMain.handle('voice:choose', async event => {
    if (!allowed(event)) return;
    const { response } = await require('electron').dialog.showMessageBox(getWindow(), {
      title: 'Spracheingabe', message: 'Wie möchtest du diktieren?',
      detail: 'Windows (Win + H) kann Sprache online bei Microsoft verarbeiten. Wähle Deutsch als Eingabesprache. Das lokale Diktat funktioniert offline. Per Rechtsklick auf das Mikrofon kannst du wechseln.',
      buttons: ['Windows', 'Lokal', 'Abbrechen'], cancelId: 2
    });
    return ['windows', 'local'][response];
  });
  ipcMain.handle('voice:windows', event => {
    if (!allowed(event)) return false;
    const win = getWindow();
    const hwnd = win.getNativeWindowHandle().readUInt32LE();
    const script = `$ErrorActionPreference = 'Stop'
Add-Type -Name VoiceTyping -Namespace Nodus -MemberDefinition @'
[DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
[DllImport("user32.dll")] public static extern void keybd_event(byte key, byte scan, uint flags, UIntPtr extra);
[DllImport("user32.dll")] public static extern short GetAsyncKeyState(int key);
'@
[Console]::WriteLine('ready')
if ([Console]::ReadLine() -ne 'start') { exit 1 }
if ([Nodus.VoiceTyping]::GetForegroundWindow().ToInt64() -ne ${hwnd}) { exit 1 }
foreach ($key in 16,17,18,91,92,72) { if ([Nodus.VoiceTyping]::GetAsyncKeyState($key) -lt 0) { exit 1 } }
[Nodus.VoiceTyping]::keybd_event(91,0,0,[UIntPtr]::Zero)
[Nodus.VoiceTyping]::keybd_event(72,0,0,[UIntPtr]::Zero)
[Nodus.VoiceTyping]::keybd_event(72,0,2,[UIntPtr]::Zero)
[Nodus.VoiceTyping]::keybd_event(91,0,2,[UIntPtr]::Zero)`;
    const exe = path.join(process.env.SystemRoot, 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');
    const child = spawn(exe, ['-NoProfile', '-NonInteractive', '-EncodedCommand', Buffer.from(script, 'utf16le').toString('base64')],
      { windowsHide: true, timeout: 6000, stdio: ['pipe', 'pipe', 'ignore'] });
    return new Promise(resolve => {
      child.once('error', () => resolve(false));
      child.once('close', code => resolve(code === 0));
      child.stdin.on('error', () => {});
      child.stdout.once('data', async () => {
        const focused = allowed(event) && win.isFocused() &&
          await event.sender.executeJavaScript("document.activeElement?.id === 'q'").catch(() => false);
        child.stdin.end(focused ? 'start\n' : 'cancel\n');
      });
    });
  });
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
