'use strict';
const { spawn } = require('node:child_process');
const { existsSync } = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { gitExecutable } = require('./git-executable');
function environment() {
  const git = gitExecutable();
  return { ...process.env, PATH: path.isAbsolute(git) ? path.dirname(git) + path.delimiter + (process.env.PATH || '') : process.env.PATH };
}

function executable() {
  const dirs = (process.env.PATH || '').split(path.delimiter);
  if (process.platform === 'win32') dirs.push(
    path.join(process.env.ProgramFiles || 'C:/Program Files', 'GitHub CLI'),
    path.join(process.env.LOCALAPPDATA || os.homedir(), 'Programs', 'GitHub CLI'));
  else dirs.push('/opt/homebrew/bin', '/usr/local/bin');
  return dirs.map(dir => path.join(dir, process.platform === 'win32' ? 'gh.exe' : 'gh')).find(existsSync);
}

function createConnection({ launch = spawn, findExecutable = executable } = {}) {
  let pending = null;
  let state = { phase: 'idle', message: 'GitHub-Verbindung prüfen', code: '' };
  let checking = null;
  const snapshot = () => ({ ...state });
  const run = (exe, args) => new Promise(resolve => {
    const child = launch(exe, args, { windowsHide: true, cwd: os.homedir(), env: environment(), stdio: ['pipe', 'pipe', 'pipe'] });
    let output = '';
    child.stdout.on('data', data => { output = (output + data).slice(-65536); });
    child.stderr.resume();
    child.stdin.on('error', () => {});
    child.stdin.end();
    child.once('error', () => resolve({ code: -1, output: '' }));
    child.once('close', code => resolve({ code, output }));
  });
  async function check() {
    if (pending) return snapshot();
    if (checking) return checking;
    checking = (async () => {
      const exe = findExecutable();
      if (!exe) return state = { phase: 'missing', code: '', message: 'GitHub CLI fehlt. Installiere sie und prüfe die Verbindung erneut.' };
      const result = await run(exe, ['auth', 'status', '--hostname', 'github.com', '--active', '--json', 'hosts']);
      try {
        const account = JSON.parse(result.output).hosts['github.com']?.find(a => a.active && a.state === 'success');
        if (result.code === 0 && account?.login) return state = {
          phase: 'connected', code: '', login: account.login,
          message: 'Verbunden als ' + account.login
        };
      } catch {}
      return state = { phase: 'disconnected', code: '', message: 'Nicht verbunden oder GitHub ist nicht erreichbar. Erneut prüfen oder anmelden.' };
    })().finally(() => { checking = null; });
    await checking;
    return snapshot();
  }
  async function login() {
    if (pending) return snapshot();
    await check();
    if (pending || state.phase === 'connected' || state.phase === 'missing') return snapshot();
    const exe = findExecutable();
    state = { phase: 'pending', code: '', message: 'GitHub-Anmeldung wird gestartet …' };
    const child = launch(exe, ['auth', 'login', '--hostname', 'github.com', '--git-protocol', 'https', '--web'],
      { windowsHide: true, cwd: os.homedir(), env: environment(), stdio: ['pipe', 'pipe', 'pipe'] });
    pending = child;
    let output = '';
    const read = data => {
      if (pending !== child) return;
      output = (output + data).slice(-8192);
      const code = output.match(/\b[A-Z0-9]{4}-[A-Z0-9]{4}\b/);
      if (code) state = { phase: 'pending', code: code[0], message: 'Gib diesen Code bei GitHub ein und bestätige die Verbindung.' };
    };
    child.stdout.on('data', read);
    child.stderr.on('data', read);
    child.stdin.on('error', () => {});
    child.stdin.end('\n');
    const timer = setTimeout(() => cancel('Der Anmeldecode ist abgelaufen. Bitte erneut verbinden.'), 15 * 60 * 1000);
    const finish = async code => {
      clearTimeout(timer);
      if (pending !== child) return;
      pending = null;
      if (code === 0) await check();
      else state = { phase: 'disconnected', code: '', message: 'Anmeldung fehlgeschlagen oder abgelaufen. Bitte erneut versuchen.' };
    };
    child.once('error', () => { void finish(-1); });
    child.once('close', code => { void finish(code); });
    return snapshot();
  }
  function cancel(message = 'Anmeldung abgebrochen.') {
    const child = pending;
    pending = null;
    if (child) { child.kill(); state = { phase: 'disconnected', code: '', message }; }
    return snapshot();
  }
  async function setupGit() {
    await check();
    if (state.phase !== 'connected') throw new Error('Bitte zuerst mit GitHub verbinden.');
    const result = await run(findExecutable(), ['auth', 'setup-git', '--hostname', 'github.com']);
    if (result.code !== 0) throw new Error('Git konnte nicht eingerichtet werden. Bitte Git installieren und erneut versuchen.');
    return { ...snapshot(), message: 'Git verwendet jetzt die GitHub-Anmeldung für HTTPS-Verbindungen.' };
  }
  return { check, login, cancel, snapshot, setupGit };
}
module.exports = { createConnection, executable };
