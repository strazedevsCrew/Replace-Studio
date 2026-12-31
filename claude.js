'use strict';
const { spawn } = require('node:child_process');
const path = require('node:path');
const { homedir } = require('node:os');
const { existsSync } = require('node:fs');

function executable() {
  const dirs = [path.join(homedir(), '.local', 'bin'), path.join(homedir(), 'AppData', 'Local', 'Microsoft', 'WinGet', 'Links'), ...(process.env.PATH || '').split(path.delimiter)];
  return dirs.filter(dir => path.isAbsolute(dir))
    .map(dir => path.join(dir, process.platform === 'win32' ? 'claude.exe' : 'claude')).find(file => existsSync(file));
}

module.exports = function runClaude(root, prompt, prefs, images = []) {
  const exe = executable();
  if (!exe) return { result: { code: 1, err: 'Claude Code fehlt. Installiere die native CLI, starte Code Studio neu und melde dich im Terminal mit „claude auth login“ an.' } };
  const args = ['-p', '--safe-mode', '--strict-mcp-config', '--permission-mode', 'dontAsk',
    '--tools', 'Read,Glob,Grep', '--output-format', 'text'];
  if (prefs.saveChats === false) args.push('--no-session-persistence');
  if (images.length) {
    args[args.indexOf('--output-format') + 1] = 'stream-json';
    args.push('--input-format', 'stream-json', '--verbose');
  }
  const minutes = Math.min(1440, Math.max(0, Number(prefs.maxDuration) || 0));
  const child = spawn(exe, args, { cwd: root, windowsHide: true, timeout: minutes * 60000 });
  const result = new Promise(resolve => {
    let out = '', err = '';
    child.stdout.setEncoding('utf8').on('data', chunk => { out += chunk; });
    child.stderr.setEncoding('utf8').on('data', chunk => { err = (err + chunk).slice(-4096); });
    child.on('error', error => resolve({ code: 1, err: error.message }));
    child.on('close', code => {
      if (images.length) {
        const lines = out.trim().split('\n');
        out = '';
        for (const line of lines) {
          try {
            const event = JSON.parse(line);
            if (event.type !== 'result') continue;
            out = event.result || event.errors?.join('\n') || '';
            if (event.is_error) code = 1;
          } catch { continue; }
        }
        if (!out && !code) code = 1;
      }
      resolve({
      code: code ?? -1, cancelled: !!child.cancelRequested, out: out.trim(),
      err: code === 0 ? '' : err.trim() || out.trim() || 'Claude Code wurde beendet. Prüfe die Anmeldung mit „claude auth status“.'
      });
    });
    child.stdin.on('error', error => { err = error.message; });
    child.stdin.end(images.length ? JSON.stringify({
      type: 'user', message: { role: 'user', content: [
        ...images, { type: 'text', text: prompt || 'Beschreibe die Bilder.' }
      ] }
    }) + '\n' : prompt);
  });
  return { child, result };
};

let pending;
module.exports.auth = function auth(login) {
  const exe = executable();
  if (!exe) return 'Claude Code fehlt · Bitte installieren';
  if (pending) return pending;
  const task = new Promise(resolve => {
    const child = spawn(exe, ['auth', login ? 'login' : 'status'], {
      cwd: homedir(), windowsHide: true, stdio: 'ignore', timeout: login ? 300000 : 15000
    });
    child.on('error', () => resolve('Claude konnte nicht starten'));
    child.on('close', code => resolve(code === 0 ? 'Angemeldet · Konto wechseln' :
      login ? 'Anmeldung erneut versuchen' : 'Bei Claude anmelden'));
  });
  if (login) pending = task.finally(() => { pending = null; });
  return task;
};
