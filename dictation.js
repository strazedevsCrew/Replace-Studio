const { spawn } = require('node:child_process');
const path = require('node:path');

module.exports = function registerDictation(ipcMain, getWindow) {
  const speech = require('./speech-framework')({ windows, local });
  const allowed = ({ sender, senderFrame }) => sender === getWindow()?.webContents &&
    senderFrame === sender.mainFrame && !speech.busy;
  ipcMain.handle('voice:choose', async event => {
    if (!allowed(event)) return;
    const modes = ['german', 'english'];
    const buttons = ['Whisper (Deutsch)', 'Whisper (Englisch)'];
    if (process.platform === 'win32') {
      modes.unshift('windows');
      buttons.unshift('Windows');
    }
    const { response } = await require('electron').dialog.showMessageBox(getWindow(), {
      title: 'Spracheingabe', message: 'Wie möchtest du diktieren?',
      detail: 'Windows nutzt die Eingabesprache (Win + Leertaste) und kann Audio online bei Microsoft verarbeiten. Whisper nutzt die gewählte Sprache. Beim ersten Start lädt Whisper ca. 250 MB von Hugging Face und verarbeitet Audio lokal.',
      buttons: [...buttons, 'Abbrechen'],
      cancelId: modes.length
    });
    return modes[response];
  });
  ipcMain.handle('voice:windows', event => {
    if (!allowed(event) || process.platform !== 'win32') return false;
    return speech.start('windows', event.sender, event);
  });
  ipcMain.handle('voice:stop', event => {
    if (event.senderFrame === event.sender.mainFrame) speech.stop(event.sender);
  });
  let active;
  ipcMain.handle('voice:start', (event, language) => allowed(event) &&
    speech.start('local', event.sender, language === 'english' ? language : 'german'));
  ipcMain.handle('voice:audio', (event, samples) => {
    if (event.senderFrame !== event.sender.mainFrame || active?.owner !== event.sender ||
        !active.ready || !(samples instanceof Float32Array) || samples.length > 128000) return false;
    active.submit(samples);
    return true;
  });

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
        session.cancel = () => {
          win.off('blur', session.stop);
          session.finish('meter-end');
        };
        win.once('blur', session.stop);
        resolve(true);
      });
      child.stdin.on('error', () => {});
      child.stdout.once('data', async () => {
        const focused = session.running && win.isFocused() &&
          await event.sender.executeJavaScript("document.activeElement?.matches('#prompt-input > textarea.voice-capture:read-write')").catch(() => false);
        if (session.running) child.stdin.end(focused ? 'start\n' : 'cancel\n');
      });
    });
  }

  function local(session, language) {
    const { utilityProcess, app } = require('electron');
    const child = utilityProcess.fork(path.join(__dirname, 'whisper.cjs'),
      [path.join(app.getPath('userData'), 'speech-models'), language]);
    active = session;
    let timer;
    session.cancel = () => {
      clearTimeout(timer);
      active = null;
      session.finish('end');
      child.kill();
    };
    function fail(value) {
      if (!session.running) return;
      session.send('error', value);
      session.stop();
    }
    timer = setTimeout(() => fail('Zeitüberschreitung beim Laden von Whisper.'), 600000);
    session.submit = samples => {
      session.ready = false;
      timer = setTimeout(() => fail('Whisper antwortet nicht.'), 90000);
      child.postMessage(samples.buffer);
    };
    child.on('message', ({ type, value }) => {
      if (!session.running) return;
      clearTimeout(timer);
      if (type === 'error') return fail(value);
      session.ready = true;
      session.send(type, value);
    });
    child.once('exit', () => fail('Whisper wurde unerwartet beendet.'));
    return true;
  }
};
