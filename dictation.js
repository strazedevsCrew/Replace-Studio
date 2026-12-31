const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { createInterface } = require('node:readline');

module.exports = function registerDictation(ipcMain, getWindow) {
  const speech = require('./speech-framework')({ windows, local });
  const allowed = ({ sender, senderFrame }) => sender === getWindow()?.webContents &&
    senderFrame === sender.mainFrame && !speech.busy && process.platform === 'win32';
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
    return speech.start('windows', event.sender, event);
  });
  ipcMain.handle('voice:stop', event => {
    if (event.senderFrame === event.sender.mainFrame) speech.stop(event.sender);
  });
  ipcMain.handle('voice:start', (event, automatic) =>
    allowed(event) && speech.start('local', event.sender, automatic === true));

  function windows(session, event) {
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
      const abort = () => { session.finish(); resolve(false); };
      session.cancel = () => { child.kill(); abort(); };
      child.once('error', abort);
      child.once('close', code => {
        if (code !== 0 || !session.running || win.isDestroyed() || !win.isFocused()) return abort();
        let monitor;
        try {
          const meter = fs.readFileSync(path.join(__dirname, 'voice-meter.ps1'), 'utf8');
          monitor = spawn(exe, ['-NoProfile', '-NonInteractive', '-EncodedCommand', Buffer.from(meter, 'utf16le').toString('base64')],
            { windowsHide: true, stdio: ['ignore', 'pipe', 'ignore'] });
        } catch { return abort(); }
        const stop = () => {
          win.off('blur', stop);
          session.finish('meter-end');
          if (monitor.exitCode === null && !monitor.killed) monitor.kill();
        };
        session.cancel = stop;
        win.once('blur', stop);
        monitor.once('error', stop);
        monitor.once('close', stop);
        createInterface({ input: monitor.stdout }).on('line', line => {
          const level = Number(line);
          if (Number.isFinite(level)) session.send('meter', level);
        });
        resolve(true);
      });
      child.stdin.on('error', () => {});
      child.stdout.once('data', async () => {
        const focused = session.running && win.isFocused() &&
          await event.sender.executeJavaScript("document.activeElement?.id === 'q'").catch(() => false);
        if (session.running) child.stdin.end(focused ? 'start\n' : 'cancel\n');
      });
    });
  }

  function local(session, automatic) {
    const script = fs.readFileSync(path.join(__dirname, 'dictation.ps1'), 'utf8');
    const exe = path.join(process.env.SystemRoot, 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');
    const child = spawn(exe, ['-NoProfile', '-NonInteractive', '-EncodedCommand', Buffer.from(script, 'utf16le').toString('base64')],
      { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] });
    let stopping = false, failed = false, timeout;
    const { send } = session;
    const stop = () => {
      if (stopping) return;
      stopping = true;
      clearTimeout(timeout);
      child.stdin.end('\n');
      timeout = setTimeout(() => child.kill(), 3200);
    };
    session.cancel = stop;
    const fail = message => {
      if (stopping) return;
      failed = true;
      send('error', message);
      stop();
    };
    const stalled = () => fail('Die lokale Spracherkennung liefert keinen Text.');
    timeout = setTimeout(stalled, automatic ? 6000 : 12000);
    let rejected = 0, loudSamples = 0, waitingForSignal = false;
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
      if (!failed && !stopping) send('error', 'Die lokale Spracherkennung wurde unerwartet beendet.');
      session.finish('end');
    });
    return true;
  }
};
