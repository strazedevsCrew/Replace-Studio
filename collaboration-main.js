const { execFile } = require('child_process');
const fs = require('fs/promises');
const path = require('path');
const { gitExecutable } = require('./git-executable');
function git(root, args) {
  return new Promise((resolve, reject) => execFile(gitExecutable(), ['-C', root, ...args], {
    windowsHide: true, timeout: 120000, maxBuffer: 4 * 1024 * 1024,
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0' }
  }, (error, stdout, stderr) => {
    if (!error) return resolve(stdout.trim());
    reject(new Error(error.code === 'ENOENT' ? 'Git fehlt. Bitte Git für Windows installieren und die App neu starten.' :
      /Authentication failed|could not read Username|terminal prompts disabled/i.test(stderr) ? 'GitHub-Anmeldung fehlt. Bitte in GitHub Desktop anmelden und das Repository dort einmal öffnen.' : stderr || error.message));
  }));
}
function repository(value) {
  if (typeof value !== 'string' || !/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+(?:\.git)?\/?$/.test(value)) throw new Error('Bitte eine GitHub-Adresse wie https://github.com/name/projekt eingeben.');
  return value.replace(/\/$/, '');
}
const CHAT_MARKER = '<!-- replace-studio-project-chat-v1 -->';
async function projectChat(data, request = fetch) {
  const repo = repository(data.url).replace(/\.git\/?$/, '').split('/').slice(-2).join('/');
  const token = String(data.token || process.env.GH_TOKEN || '').trim();
  if (!token) throw new Error('Bitte deinen GitHub-Zugangscode eingeben. Unter „Wie bekomme ich den Code?“ findest du die Anleitung.');
  const call = async (endpoint, method = 'GET', body) => {
    const response = await request(`https://api.github.com/repos/${repo}/${endpoint}`, {
      method, headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'Replace-Studio', 'Content-Type': 'application/json' },
      ...(body ? { body: JSON.stringify(body) } : {}), signal: AbortSignal.timeout(20000)
    });
    if (!response.ok) throw new Error(`GitHub (${response.status}): Zugriff und Token prüfen. Issues müssen im Repository aktiviert sein.`);
    return response.json();
  };
  // Find by a stable marker, including closed rooms; never create a room during polling.
  let room;
  for (let page = 1; ; page++) {
    const issues = await call(`issues?state=all&sort=created&direction=asc&per_page=100&page=${page}`);
    room = issues.find(issue => !issue.pull_request && issue.body?.includes(CHAT_MARKER));
    if (room || issues.length < 100) break;
  }
  if (!room && data.mode === 'join') room = await call('issues', 'POST', { title: 'Replace Studio · Projektchat', body: `${CHAT_MARKER}\nGemeinsamer Projektchat. Nachrichten sind für alle Personen mit Repository-Zugriff sichtbar.` });
  if (!room) throw new Error('Bitte zuerst dem Projektchat beitreten.');
  if (data.mode === 'send') {
    const message = String(data.message || '').trim();
    if (!message || message.length > 10000) throw new Error('Bitte eine Nachricht mit 1 bis 10.000 Zeichen eingeben.');
    await call(`issues/${room.number}/comments`, 'POST', { body: message });
  }
  const comments = [];
  for (let page = 1; ; page++) {
    const batch = await call(`issues/${room.number}/comments?per_page=100&page=${page}`);
    comments.push(...batch);
    if (batch.length < 100) break;
  }
  return { url: room.html_url, messages: comments.map(item => ({ id: item.id, author: item.user?.login || 'GitHub', text: item.body, date: item.created_at })) };
}
function install({ ipcMain, dialog, BrowserWindow }) {
  const busy = new Set();
  ipcMain.handle('collaboration', async (event, root, action, data = {}) => {
    if (action === 'chat') return projectChat(data);
    if (action === 'clone') {
      const url = repository(data.url);
      const choice = await dialog.showOpenDialog(BrowserWindow.fromWebContents(event.sender), { title: 'Übergeordneten Ordner für das gemeinsame Projekt wählen', properties: ['openDirectory'] });
      if (choice.canceled) return null;
      const parent = choice.filePaths[0], target = path.join(parent, url.split('/').pop().replace(/\.git$/, ''));
      await git(parent, ['clone', '--', url, target]);
      return target;
    }
    if (typeof root !== 'string' || !path.isAbsolute(root)) throw new Error('Bitte zuerst einen Projektordner öffnen.');
    root = await fs.realpath(root);
    if (busy.has(root)) throw new Error('Für dieses Projekt läuft bereits eine Git-Aktion.');
    busy.add(root);
    try {
      let top;
      try { top = await git(root, ['rev-parse', '--show-toplevel']); } catch {}
      if (top && path.resolve(top).toLowerCase() !== path.resolve(root).toLowerCase()) throw new Error('Bitte den Hauptordner des Git-Projekts öffnen.');
      if (action === 'connect') {
        const url = repository(data.url);
        if (!top) await git(root, ['init', '-b', 'main']);
        const remotes = await git(root, ['remote']);
        if (remotes.split('\n').includes('origin')) {
          if (await git(root, ['remote', 'get-url', 'origin']) !== url) throw new Error('Das Projekt ist bereits mit einem anderen Repository verbunden.');
        } else await git(root, ['remote', 'add', 'origin', url]);
        return 'Projekt verbunden. Bei einem bestehenden GitHub-Projekt bitte „Projekt herunterladen“ verwenden.';
      }
      if (!top) throw new Error('Dieses Projekt ist noch nicht verbunden.');
      if (action === 'status') {
        const status = await git(root, ['status', '--short', '--branch']);
        let remote = ''; try { remote = await git(root, ['remote', 'get-url', 'origin']); } catch {}
        return { status, remote };
      }
      if (action === 'fetch') { await git(root, ['fetch', 'origin', '--prune']); return 'Stand auf GitHub geprüft.'; }
      if (action === 'pull') {
        if (await git(root, ['status', '--porcelain'])) throw new Error('Bitte lokale Änderungen zuerst hochladen oder selbst committen. Danach erneut abrufen.');
        await git(root, ['pull', '--ff-only', '--no-rebase', 'origin', await git(root, ['symbolic-ref', '--short', 'HEAD'])]);
        return 'Änderungen abgerufen.';
      }
      if (action === 'push') {
        if (!data.message || !String(data.message).trim()) throw new Error('Bitte eine Beschreibung der Änderungen eingeben.');
        if (await git(root, ['diff', '--name-only', '--diff-filter=U'])) throw new Error('Bitte zuerst die Dateikonflikte lösen.');
        await git(root, ['var', 'GIT_AUTHOR_IDENT']);
        if (await git(root, ['status', '--porcelain'])) {
          await git(root, ['add', '--all']);
          await git(root, ['commit', '-m', String(data.message)]);
        }
        const branch = await git(root, ['symbolic-ref', '--short', 'HEAD']);
        await git(root, ['push', '--set-upstream', 'origin', branch]);
        return 'Änderungen hochgeladen.';
      }
      throw new Error('Unbekannte Aktion.');
    } finally { busy.delete(root); }
  });
}
module.exports = { install, git, gitExecutable, repository, projectChat };

