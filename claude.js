'use strict';
const { spawn } = require('node:child_process');
const path = require('node:path');
const { homedir } = require('node:os');
const { existsSync } = require('node:fs');

function executable() {
  const dirs = [path.join(homedir(), '.local', 'bin'), path.join(homedir(), 'AppData', 'Local', 'Microsoft', 'WinGet', 'Links'), ...(process.env.PATH || '').split(path.delimiter)];
  if (process.platform === 'win32') {
    const local = process.env.LOCALAPPDATA || path.join(homedir(), 'AppData', 'Local');
    dirs.push(path.join(local, 'Microsoft', 'WinGet', 'Packages', 'Anthropic.ClaudeCode_Microsoft.Winget.Source_8wekyb3d8bbwe'));
  }
  return dirs.filter(dir => path.isAbsolute(dir))
    .map(dir => path.join(dir, process.platform === 'win32' ? 'claude.exe' : 'claude')).find(file => existsSync(file));
}

module.exports = function runClaude(root, prompt, prefs, images = [], model, effort) {
  const exe = executable();
  if (!exe) return { result: { code: 1, err: 'Claude Code fehlt. Installiere die native CLI, starte Code Studio neu und melde dich im Claude-Menü an.' } };
  const args = ['-p', '--safe-mode', '--strict-mcp-config', '--permission-mode', 'dontAsk',
    '--tools', 'Read,Glob,Grep', '--output-format', 'stream-json', '--verbose'];
  if (['haiku', 'sonnet', 'opus'].includes(model)) {
    args.push('--model', model);
    if (model !== 'haiku' && ['medium', 'high'].includes(effort)) args.push('--effort', effort);
  }
  if (prefs.saveChats === false) args.push('--no-session-persistence');
  if (images.length) args.push('--input-format', 'stream-json');
  const minutes = Math.min(1440, Math.max(0, Number(prefs.maxDuration) || 0));
  const child = spawn(exe, args, { cwd: root, windowsHide: true, timeout: minutes * 60000 });
  const result = new Promise(resolve => {
    let out = '', err = '';
    child.stdout.setEncoding('utf8').on('data', chunk => { out += chunk; });
    child.stderr.setEncoding('utf8').on('data', chunk => { err = (err + chunk).slice(-4096); });
    child.on('error', error => resolve({ code: 1, err: error.message }));
    child.on('close', code => {
      const limits = new Map();
      {
        const lines = out.trim().split('\n');
        out = '';
        for (const line of lines) {
          try {
            const event = JSON.parse(line);
            if (event.type === 'rate_limit_event') {
              const info = event.rate_limit_info;
              const minutes = {five_hour:300, seven_day:10080}[info?.rateLimitType];
              const used = info?.status === 'rejected' ? 1 : info?.utilization;
              if (Number.isFinite(minutes) && Number.isFinite(used) && used >= 0 && used <= 1 && Number.isFinite(info.resetsAt)) {
                limits.set(minutes, {window_minutes:minutes, used_percent:used * 100, resets_at:info.resetsAt});
              }
            }
            if (event.type !== 'result') continue;
            out = event.result || event.errors?.join('\n') || '';
            if (event.is_error) code = 1;
          } catch { continue; }
        }
        if (!out && !code) code = 1;
      }
      resolve({
        limits: [...limits.values()],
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

function authStatus(exe) {
  return new Promise(resolve => {
    const child = spawn(exe, ['auth', 'status', '--json'], {
      cwd: homedir(), windowsHide: true, stdio: ['ignore', 'pipe', 'ignore'], timeout: 8000
    });
    let output = '';
    child.stdout.setEncoding('utf8').on('data', chunk => { output += chunk; });
    child.on('error', () => resolve('Claude konnte nicht starten'));
    child.on('close', (code, signal) => {
      if (signal) return resolve('Claude-Status erneut prüfen');
      try {
        const status = JSON.parse(output.trim());
        if (status.loggedIn === true && code === 0) return resolve('Angemeldet · Status aktualisieren');
        if (status.loggedIn === false) return resolve('Bei Claude Code anmelden');
      } catch {}
      resolve('Claude-Status erneut prüfen');
    });
  });
}

let pending;
module.exports.auth = function auth(login) {
  const exe = executable();
  if (!exe) return 'Claude Code fehlt · Bitte installieren';
  if (pending) return pending;
  if (!login) return authStatus(exe);
  pending = (async () => {
    await new Promise(resolve => {
      const child = spawn(exe, ['auth', 'login'], {
        cwd: homedir(), windowsHide: true, stdio: 'ignore', timeout: 120000
      });
      child.on('error', resolve);
      child.on('close', resolve);
    });
    const updated = await authStatus(exe);
    return updated === 'Bei Claude Code anmelden' ? 'Claude-Code-Anmeldung erneut versuchen' : updated;
  })().finally(() => { pending = null; });
  return pending;
};
