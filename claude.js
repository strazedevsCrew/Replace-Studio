'use strict';
const { spawn } = require('node:child_process');
const path = require('node:path');
const { homedir } = require('node:os');
const { existsSync } = require('node:fs');

module.exports = function runClaude(root, prompt, prefs) {
  const dirs = [path.join(homedir(), '.local', 'bin'), ...(process.env.PATH || '').split(path.delimiter)];
  const exe = dirs.filter(dir => path.isAbsolute(dir))
    .map(dir => path.join(dir, process.platform === 'win32' ? 'claude.exe' : 'claude')).find(file => existsSync(file));
  if (!exe) return { result: { code: 1, err: 'Claude Code fehlt. Installiere die native CLI, starte Code Studio neu und melde dich im Terminal mit „claude auth login“ an.' } };
  const args = ['-p', '--safe-mode', '--strict-mcp-config', '--permission-mode', 'dontAsk',
    '--tools', 'Read,Glob,Grep', '--output-format', 'text'];
  if (prefs.saveChats === false) args.push('--no-session-persistence');
  const minutes = Math.min(1440, Math.max(0, Number(prefs.maxDuration) || 0));
  const child = spawn(exe, args, { cwd: root, windowsHide: true, timeout: minutes * 60000 });
  const result = new Promise(resolve => {
    let out = '', err = '';
    child.stdout.setEncoding('utf8').on('data', chunk => { out += chunk; });
    child.stderr.setEncoding('utf8').on('data', chunk => { err = (err + chunk).slice(-4096); });
    child.on('error', error => resolve({ code: 1, err: error.message }));
    child.on('close', code => resolve({
      code: code ?? -1, cancelled: !!child.cancelRequested, out: out.trim(),
      err: code === 0 ? '' : err.trim() || out.trim() || 'Claude Code wurde beendet. Prüfe die Anmeldung mit „claude auth status“.'
    }));
    child.stdin.on('error', error => { err = error.message; });
    child.stdin.end(prompt);
  });
  return { child, result };
};
