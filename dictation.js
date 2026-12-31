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
      detail: 'Automatisch startet lokal und wechselt bei Problemen dauerhaft zur Windows-Spracheingabe (Win + H). Windows kann deine Sprache online bei Microsoft verarbeiten. Per Rechtsklick auf das Mikrofon kannst du die Auswahl ändern.',
      buttons: ['Automatisch', 'Windows', 'Nur offline', 'Abbrechen'], cancelId: 3
    });
    return ['auto', 'windows', 'offline'][response];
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
      child.once('close', code => {
        if (code !== 0 || !allowed(event) || !win.isFocused()) return resolve(false);
        const sender = event.sender;
        const meter = fs.readFileSync(path.join(__dirname, 'voice-meter.ps1'), 'utf8');
        const monitor = spawn(exe, ['-NoProfile', '-NonInteractive', '-EncodedCommand', Buffer.from(meter, 'utf16le').toString('base64')],
          { windowsHide: true, stdio: ['ignore', 'pipe', 'ignore'] });
        const stop = () => {
          if (active?.child !== monitor) return;
          active = null;
          sender.off('destroyed', stop);
          sender.off('did-start-navigation', stop);
          sender.off('render-process-gone', stop);
          win.off('blur', stop);
          if (monitor.exitCode === null) monitor.kill();
          if (!sender.isDestroyed()) sender.send('voice:event', { type: 'meter-end' });
        };
        active = { child: monitor, sender, stop };
        sender.once('destroyed', stop);
        sender.once('did-start-navigation', stop);
        sender.once('render-process-gone', stop);
        win.once('blur', stop);
        monitor.once('error', stop);
        monitor.once('close', stop);
        createInterface({ input: monitor.stdout }).on('line', line => {
          if (active?.child === monitor && !sender.isDestroyed())
            sender.send('voice:event', { type: 'meter', value: Number(line) });
        });
        resolve(true);
      });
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
  ipcMain.handle('voice:start', ({ sender, senderFrame }, automatic) => {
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
    const fail = message => {
      if (stopping) return;
      failed = true;
      send('error', message);
      stop();
    };
    const stalled = () => fail('Die lokale Spracherkennung liefert keinen Text.');
    timeout = setTimeout(stalled, automatic ? 6000 : 12000);
    let rejected = 0, loudSamples = 0, waitingForSignal = false;
    sender.once('destroyed', stop);
    sender.once('render-process-gone', stop);
    sender.once('did-start-navigation', stop);
    child.stdin.on('error', () => {});
    child.on('error', error => { failed = true; send('error', error.message); });
    createInterface({ input: child.stdout }).on('line', line => {
      const [type, ...words] = line.split(' ');
      if (type === 'error') return fail(words.join(' '));
      if (!stopping && (type === 'ready' || type === 'text' || type === 'partial')) {
        clearTimeout(timeout);
        loudSamples = 0;
        if (type === 'text') rejected = 0;
        waitingForSignal = automatic && type === 'ready';
        if (waitingForSignal) timeout = setTimeout(() => fail('Kein Mikrofonsignal.'), 12000);
      }
      if (automatic && !stopping) {
        if (waitingForSignal && type === 'level' && Number(words[0]) > 0) {
          waitingForSignal = false;
          clearTimeout(timeout);
        }
        if (type === 'level' && Number(words[0]) >= 10 && ++loudSamples === 5)
          timeout = setTimeout(stalled, 8000);
        if (type === 'retry' && ++rejected >= 2) {
          send(type, words.join(' '));
          return stalled();
        }
      }
      send(type, words.join(' '));
    });
    child.once('close', code => {
      clearTimeout(timeout);
      for (const event of ['destroyed', 'render-process-gone', 'did-start-navigation']) sender.off(event, stop);
      if (!failed && !stopping) send('error', 'Die lokale Spracherkennung wurde unerwartet beendet.');
      send('end');
      active = null;
    });
    return true;
  });
};
