(() => {
  const dialog = document.createElement('dialog');
  dialog.id = 'collaboration-dialog';
  const title = 'Gemeinsam arbeiten';
  dialog.setAttribute('aria-labelledby', 'collab-title');
  dialog.innerHTML = `<button type="button" class="collab-close" aria-label="Schließen"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></button>
    <h2>${title}</h2>
    <p>Installiert Git und ladet euch bei privaten Projekten auf GitHub ein.</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-link="https://github.com/new">GitHub-Projekt erstellen</button><button type="button" data-link="https://desktop.github.com/">GitHub Desktop öffnen</button><button type="button" data-link="https://git-scm.com/downloads/win">Git herunterladen</button></div>
    <p><label>Link zu eurem GitHub-Projekt<br><input id="collab-url" placeholder="https://github.com/name/projekt" style="width:100%"></label></p>
    <p><button type="button" data-action="connect">Projekt verbinden</button> <button type="button" data-action="clone">Projekt herunterladen</button></p>
    <p id="collab-project"></p><pre id="collab-status" style="white-space:pre-wrap;max-height:180px;overflow:auto"></pre>
    <p><button type="button" data-action="status">Status aktualisieren</button> <button type="button" data-action="fetch">GitHub prüfen</button> <button type="button" data-action="pull">Änderungen abrufen</button></p>
    <p><label for="collab-message">Was hast du geändert?</label><input id="collab-message" placeholder="Zum Beispiel: Startseite ergänzt"></p>
    <p>Prüfe vor dem Hochladen die Dateiliste.</p>
    <button type="button" data-action="push">Änderungen hochladen</button>
    <p id="collab-result" role="status" style="white-space:pre-wrap;user-select:text"></p>
    <p>Konflikte könnt ihr in GitHub Desktop lösen.</p>`;
  dialog.querySelector('h2').id = 'collab-title';
  const close = dialog.querySelector('.collab-close');
  let closing = false;
  async function closeSmoothly(event) {
    event.preventDefault();
    if (closing || !dialog.open) return;
    closing = true;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !document.body.classList.contains('pref-reduceMotion')) {
      const current = getComputedStyle(dialog);
      const animation = dialog.animate([
        { opacity: current.opacity, transform: current.transform },
        { opacity: 0, transform: 'translateY(8px) scale(.98)' }
      ], { duration: 260, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
      dialog.classList.add('is-closing');
      let fallback;
      await Promise.race([animation.finished.catch(() => {}), new Promise(resolve => { fallback = setTimeout(resolve, 320); })]);
      clearTimeout(fallback);
      dialog.close();
      animation.cancel();
    } else dialog.close();
    dialog.classList.remove('is-closing');
    closing = false;
  }
  close.addEventListener('click', closeSmoothly);
  dialog.addEventListener('cancel', closeSmoothly);
  function isBackdropEvent(event) {
    if (event.target !== dialog || !dialog.matches(':modal')) return false;
    const { left, top, right, bottom } = dialog.getBoundingClientRect();
    return event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom;
  }
  let pressedBackdrop = false;
  dialog.addEventListener('pointerdown', event => {
    pressedBackdrop = event.isPrimary && event.button === 0 && isBackdropEvent(event);
  }, true);
  dialog.addEventListener('click', event => {
    if (pressedBackdrop && event.detail > 0 && isBackdropEvent(event)) closeSmoothly(event);
    pressedBackdrop = false;
  });
  dialog.addEventListener('close', () => { pressedBackdrop = false; });
  dialog.querySelectorAll('input').forEach(input => input.removeAttribute('style'));
  dialog.querySelector('#collab-url').type = 'url';
  dialog.querySelectorAll('[data-action="connect"], [data-action="push"]').forEach(button => button.classList.add('collab-primary'));
  dialog.querySelector('[data-link]').parentElement.className = 'collab-links';
  document.body.append(dialog);
  const chat = document.createElement('section');
  chat.id = 'collab-chat';
  chat.innerHTML = `<h3>Projektchat</h3>
    <p>Bei öffentlichen Projekten ist auch der Chat öffentlich.</p>
    <label>Persönlicher GitHub-Token <input id="collab-token" type="password" autocomplete="off" aria-describedby="collab-chat-state" placeholder="GitHub-Token einfügen"></label>
    <details class="collab-token-guide"><summary><span>Wie bekomme ich den Code?</span></summary>
      <ol><li>Öffne „Zugangscode erstellen“ und melde dich bei GitHub an.</li>
      <li>Vergib einen Namen und ein Ablaufdatum. Wähle den Projektbesitzer und das Repository aus.</li>
      <li>Setze „Permissions → Issues“ auf „Read and write“.</li>
      <li>Kopiere den Token über „Generate token“ und füge ihn hier ein.</li></ol>
      <p>Du brauchst Zugriff auf das Projekt. Behalte deinen Token für dich.</p>
    </details>
    <p><button type="button" id="collab-token-help">Zugangscode erstellen</button> <button type="button" id="collab-join" class="collab-primary">Chat beitreten</button></p>
    <p id="collab-chat-state" role="status">Der Token gilt nur für diese Sitzung.</p>
    <div id="collab-chat-messages" role="log" aria-label="Projektnachrichten"></div>
    <form id="collab-chat-form"><label>Nachricht<textarea id="collab-chat-input" rows="3" maxlength="10000" placeholder="Nachricht oder Code an dein Team"></textarea></label><button id="collab-chat-send" type="submit" disabled>Senden</button></form>`;
  dialog.querySelector('h2').after(chat);
  chat.before(dialog.querySelector('#collab-url').closest('p'));
  const git = document.createElement('details');
  git.className = 'collab-git';
  const summary = document.createElement('summary');
  summary.textContent = 'Projekt & Dateien';
  const gitIndicator = document.createElement('span');
  gitIndicator.className = 'collab-git-indicator';
  gitIndicator.setAttribute('aria-hidden', 'true');
  summary.append(gitIndicator);
  git.append(summary);
  while (chat.nextSibling) git.append(chat.nextSibling);
  dialog.append(git);
  const gitContent = document.createElement('div');
  gitContent.className = 'collab-git-content';
  while (summary.nextSibling) gitContent.append(summary.nextSibling);
  git.append(gitContent);
  let gitAnimation;
  let gitExpanded = false;
  summary.addEventListener('click', event => {
    event.preventDefault();
    const from = git.open ? gitContent.getBoundingClientRect().height : 0;
    gitAnimation?.cancel();
    gitExpanded = !gitExpanded;
    git.classList.toggle('is-expanded', gitExpanded);
    git.open = true;
    const to = gitExpanded ? gitContent.scrollHeight : 0;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('pref-reduceMotion');
    if (reduced) { git.open = gitExpanded; return; }
    const animation = gitContent.animate([
      { height: `${from}px`, opacity: from ? 1 : 0 },
      { height: `${to}px`, opacity: gitExpanded ? 1 : 0 }
    ], { duration: 360, easing: 'cubic-bezier(.22,1,.36,1)' });
    gitAnimation = animation;
    animation.onfinish = () => { git.open = gitExpanded; gitAnimation = null; };
  });
  dialog.addEventListener('close', () => {
    gitAnimation?.cancel();
    gitAnimation = null;
    git.open = gitExpanded;
  });
  const guide = chat.querySelector('.collab-token-guide');
  function showCollaboration() {
    dialog.style.removeProperty('height');
    const guideOpen = guide.open;
    guide.open = git.open = false;
    dialog.classList.toggle('collab-chat-active', Boolean(chatRepo));
    if (chatRepo) dialog.show();
    else dialog.showModal();
    // Expanded sections and status messages scroll within the initial card size.
    dialog.style.height = `${dialog.offsetHeight}px`;
    guide.open = guideOpen;
    git.open = gitExpanded;
  }
  chat.querySelector('#collab-chat-messages').hidden = true;
  chat.querySelector('#collab-chat-form').hidden = true;
  chat.querySelector('#collab-join').parentElement.className = 'collab-join-actions';
  const emblem = document.createElement('div');
  emblem.className = 'collab-emblem';
  emblem.setAttribute('aria-hidden', 'true');
  emblem.innerHTML = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 7h16a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-8l-6 5v-5H5a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3Z"/><path d="M10 3h16a3 3 0 0 1 3 3v12M8 14h10M8 18h6"/></svg>';
  dialog.querySelector('h2').before(emblem);
  const projectLabel = dialog.querySelector('#collab-url').closest('label');
  projectLabel.firstChild.textContent = 'GitHub-Projekt';
  chat.querySelector('#collab-join').innerHTML = '<span>Chat beitreten</span><span class="collab-join-spinner" aria-hidden="true"></span>';
  const projectCard = dialog.querySelector('#collab-url').closest('p');
  projectCard.classList.add('collab-project-card');
  const projectHint = document.createElement('span');
  projectHint.className = 'collab-field-hint';
  projectHint.textContent = 'Verwendet denselben Projektlink.';
  projectCard.append(projectHint);
  const setupCard = document.createElement('section');
  setupCard.className = 'collab-file-card';
  setupCard.innerHTML = '<h3>Projekt verbinden</h3>';
  const connectRow = gitContent.querySelector('[data-action="connect"]').parentElement;
  const setupNodes = [];
  for (let node = gitContent.firstChild; node; node = node.nextSibling) {
    setupNodes.push(node);
    if (node === connectRow) break;
  }
  setupNodes.forEach(node => setupCard.append(node));
  gitContent.prepend(setupCard);
  connectRow.className = 'collab-action-row';
  const statusCard = document.createElement('section');
  statusCard.className = 'collab-file-card collab-file-status';
  statusCard.innerHTML = '<h3>Arbeitsstand</h3>';
  const projectPath = dialog.querySelector('#collab-project');
  const statusOutput = dialog.querySelector('#collab-status');
  const syncRow = dialog.querySelector('[data-action="status"]').parentElement;
  setupCard.after(statusCard);
  syncRow.className = 'collab-action-row';
  statusCard.append(projectPath, statusOutput, syncRow);
  const uploadCard = document.createElement('section');
  uploadCard.className = 'collab-file-card';
  uploadCard.innerHTML = '<h3>Änderungen teilen</h3>';
  statusCard.after(uploadCard);
  while (uploadCard.nextSibling) uploadCard.append(uploadCard.nextSibling);
  const messageInput = uploadCard.querySelector('#collab-message');
  const messageLabel = messageInput.labels[0];
  document.addEventListener('pointerdown', event => {
    if (event.isPrimary && event.button === 0 && document.activeElement === messageInput &&
        event.target !== messageInput && !messageLabel.contains(event.target)) {
      messageInput.blur();
    }
  }, true);
  let chatRepo = '', chatBusy = false, chatTimer;
  const chatState = chat.querySelector('#collab-chat-state');
  const chatInput = chat.querySelector('textarea');
  const chatSend = chat.querySelector('#collab-chat-send');
  const chatJoin = chat.querySelector('#collab-join');
  chat.querySelector('#collab-token-help').onclick = () => api.openExternal('https://github.com/settings/personal-access-tokens/new');
  async function updateChat(mode) {
    if (chatBusy) return;
    const url = mode === 'join' ? dialog.querySelector('#collab-url').value.trim() : chatRepo;
    if (!url) { chatState.textContent = 'Bitte oben den Link zu eurem GitHub-Projekt eingeben.'; return; }
    chatBusy = true; chatSend.disabled = true; chatJoin.disabled = true;
    if (mode === 'join') { chatJoin.classList.add('is-loading'); chatJoin.firstElementChild.textContent = 'Verbinden …'; }
    const draft = chatInput.value;
    try {
      const response = await api.collaboration(null, 'chat', { url, token: chat.querySelector('#collab-token').value, mode, message: draft });
      chatRepo = url;
      chat.classList.add('is-connected');
      chat.querySelector('#collab-chat-messages').hidden = false;
      chat.querySelector('#collab-chat-form').hidden = false;
      const list = chat.querySelector('#collab-chat-messages');
      const atBottom = list.scrollHeight - list.scrollTop - list.clientHeight < 32;
      const nodes = response.messages.map(message => {
        const item = document.createElement('article');
        const author = document.createElement('strong'); author.textContent = message.author;
        const date = document.createElement('time'); date.textContent = new Date(message.date).toLocaleString('de-DE');
        const body = document.createElement('pre'); body.textContent = message.text;
        item.append(author, date, body); return item;
      });
      if (!nodes.length) { const empty = document.createElement('p'); empty.textContent = 'Der Chat ist bereit. Schreib die erste Nachricht.'; nodes.push(empty); }
      list.replaceChildren(...nodes);
      if (atBottom || mode !== 'read') list.scrollTop = list.scrollHeight;
      if (mode === 'send' && chatInput.value === draft) chatInput.value = '';
      chatState.textContent = `Verbunden mit ${url.replace('https://github.com/', '')}`;
      // A modeless panel leaves the code editor usable while chatting.
      if (mode === 'join' && dialog.open && !closing) {
        dialog.close();
        showCollaboration();
      }
      clearInterval(chatTimer);
      chatTimer = setInterval(() => { if (dialog.open && !document.hidden) updateChat('read'); }, 10000);
    } catch (error) { chatState.textContent = errMsg(error); }
    finally { chatBusy = false; chatSend.disabled = !chatRepo; chatJoin.disabled = false; chatJoin.classList.remove('is-loading'); chatJoin.firstElementChild.textContent = 'Chat beitreten'; }
  }
  chatJoin.onclick = () => updateChat('join');
  chat.querySelector('form').onsubmit = event => { event.preventDefault(); if (chatInput.value.trim()) updateChat('send'); };
  dialog.addEventListener('close', () => { if (!dialog.open) clearInterval(chatTimer); });
  const result = dialog.querySelector('#collab-result');
  let working = false;
  async function status() {
    dialog.querySelector('#collab-project').textContent = root || 'Kein Projekt geöffnet';
    dialog.querySelector('#collab-status').textContent = '';
    if (!root) return;
    const state = await api.collaboration(root, 'status');
    if (!dialog.querySelector('#collab-url').value && /^https:\/\/github\.com\//.test(state.remote || '')) dialog.querySelector('#collab-url').value = state.remote;
    dialog.querySelector('#collab-status').textContent = (state.remote || 'Noch kein Repository verbunden') + '\n' + state.status;
  }
  dialog.querySelectorAll('[data-link]').forEach(button => button.onclick = () => api.openExternal(button.dataset.link));
  dialog.querySelectorAll('[data-action]').forEach(button => button.onclick = async () => {
    if (working) return;
    working = true;
    const actionButtons = dialog.querySelectorAll('button:not(.collab-close)');
    actionButtons.forEach(b => b.disabled = true);
    const project = root;
    result.textContent = 'Wird ausgeführt …';
    try {
      const action = button.dataset.action;
      if (action !== 'status' && action !== 'fetch' && action !== 'clone' && await flush() === false) throw new Error('Dateien konnten nicht gespeichert werden.');
      if (action === 'pull' && dirtyFiles.size) throw new Error('Bitte zuerst alle offenen Dateien speichern.');
      if (action === 'push' && (prefs.gitName || prefs.gitEmail)) await api.preferencesGit(project, 'identity');
      if (action === 'push' && !await api.preferencesConfirm('Alle nicht ignorierten Änderungen im angezeigten Projekt committen und zu GitHub hochladen?')) { result.textContent = 'Abgebrochen.'; return; }
      const response = await api.collaboration(project, action, { url: dialog.querySelector('#collab-url').value.trim(), message: messageInput.value.trim() });
      if (action === 'clone' && response) await loadRoot(response);
      if (action === 'pull' && root === project) { await reloadTree(); await reloadOpen(); }
      result.textContent = typeof response === 'string' && action !== 'clone' ? response : 'Status aktualisiert.';
      await status();
    } catch (error) { result.textContent = errMsg(error); }
    finally { working = false; actionButtons.forEach(b => b.disabled = false); }
  });
  const button = document.createElement('button');
  button.textContent = title;
  button.onclick = () => { closeTitleMenu(); if (!dialog.open) { showCollaboration(); if (chatRepo) updateChat('read'); } result.textContent = ''; status().catch(error => result.textContent = errMsg(error)); };
  button.id = 'collaboration-shortcut';
  button.type = 'button';
  button.title = title;
  button.setAttribute('aria-label', title);
  button.innerHTML = '<span class="ic"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="7" r="3"/><circle cx="4.5" cy="9" r="2"/><circle cx="19.5" cy="9" r="2"/><path d="M7 20v-2a5 5 0 0 1 10 0v2M2 19v-2a3 3 0 0 1 3-3M22 19v-2a3 3 0 0 0-3-3"/></svg></span>';
  button.onclick = () => { closeTitleMenu(); if (!dialog.open) { showCollaboration(); if (chatRepo) updateChat('read'); } result.textContent = ''; status().catch(error => result.textContent = errMsg(error)); };
  document.querySelector('#account-avatar').before(button);
})();
