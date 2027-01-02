'use strict';
(() => {
  const dialog = document.createElement('dialog');
  dialog.id = 'github-dialog';
  dialog.setAttribute('aria-labelledby', 'github-title');
  dialog.innerHTML = `<header><h2 id="github-title">GitHub verbinden</h2><button type="button" data-action="close" aria-label="Schließen">×</button></header>
    <p>Verbinde dein GitHub-Konto über die Freigabe im Browser.</p>
    <p id="github-status" role="status" aria-live="polite"></p>
    <div id="github-device" hidden><strong id="github-code"></strong><button type="button" data-action="copy">Code kopieren</button><button type="button" data-action="browser">Freigabe öffnen</button></div>
    <p class="github-hint">Die Anmeldung wird von der GitHub CLI verwaltet und auch außerhalb dieser App verwendet. Sie lädt noch keine Dateien hoch.</p>
    <footer><button type="button" data-action="install" hidden>GitHub CLI installieren</button><button type="button" data-action="refresh">Erneut prüfen</button><button type="button" data-action="login">Mit GitHub verbinden</button><button type="button" data-action="cancel" hidden>Anmeldung abbrechen</button><button type="button" data-action="git" hidden>Für Git verwenden</button></footer>`;
  dialog.querySelector('h2').prepend(chatIcons.image('github'));
  document.body.append(dialog);
  const button = action => dialog.querySelector(`[data-action="${action}"]`);
  const status = dialog.querySelector('#github-status');
  let state = {}, timer, working = false, previousFocus;
  function draw(next) {
    state = next;
    status.textContent = state.message;
    dialog.querySelector('#github-code').textContent = state.code || '';
    dialog.querySelector('#github-device').hidden = !state.code;
    button('login').hidden = ['connected', 'pending', 'missing'].includes(state.phase);
    button('cancel').hidden = state.phase !== 'pending';
    button('git').hidden = state.phase !== 'connected';
    button('install').hidden = state.phase !== 'missing';
    button('refresh').hidden = state.phase === 'pending';
  }
  async function perform(task) {
    if (working) return;
    working = true;
    for (const action of ['login', 'refresh', 'git']) button(action).disabled = true;
    try { draw(await task()); }
    catch { status.textContent = 'Die GitHub-Verbindung konnte nicht aktualisiert werden. Bitte Git und GitHub CLI prüfen und erneut versuchen.'; }
    finally {
      working = false;
      for (const action of ['login', 'refresh', 'git']) button(action).disabled = false;
    }
  }
  async function openLink(url) {
    try { await api.openExternal(url); }
    catch { status.textContent = 'Der Browser konnte nicht geöffnet werden: ' + url; }
  }
  button('close').onclick = () => dialog.close();
  button('refresh').onclick = () => perform(() => api.githubState(true));
  button('login').onclick = () => perform(() => api.githubLogin());
  button('cancel').onclick = () => perform(() => api.githubCancel());
  button('git').onclick = () => perform(() => api.githubSetupGit());
  button('install').onclick = () => openLink('https://cli.github.com/');
  button('browser').onclick = () => openLink('https://github.com/login/device');
  button('copy').onclick = async () => {
    try { await navigator.clipboard.writeText(state.code); status.textContent = 'Code kopiert. Bestätige jetzt die Verbindung bei GitHub.'; }
    catch { status.textContent = 'Bitte den angezeigten Code markieren und kopieren.'; }
  };
  dialog.addEventListener('close', () => { clearInterval(timer); previousFocus?.focus(); });
  window.openGitHubConnection = () => {
    if (dialog.open) return;
    previousFocus = document.activeElement;
    dialog.showModal();
    button('close').focus();
    void perform(() => api.githubState(true));
    timer = setInterval(() => {
      if (state.phase === 'pending') void perform(() => api.githubState(false));
    }, 1000);
  };
})();
