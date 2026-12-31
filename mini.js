'use strict';
const preferencesKey = 'replace-studio-preferences';
function applyUiFont(savedPreferences) {
  let uiFont = 'system';
  try { uiFont = JSON.parse(savedPreferences)?.uiFont || uiFont; } catch {}
  document.documentElement.dataset.uiFont = uiFont;
}
applyUiFont(localStorage.getItem(preferencesKey));
window.addEventListener('storage', event => {
  if (event.key === preferencesKey || event.key === null) applyUiFont(event.newValue);
});

const prompt = document.querySelector('#prompt'), messages = document.querySelector('#messages'), state = document.querySelector('#state');
let current = null;
function add(text, kind) { const node = document.createElement('div'); node.className = 'entry ' + kind; node.textContent = text; messages.append(node); messages.scrollTop = messages.scrollHeight; return node; }
async function send() {
  const value = prompt.value.trim(); if (!value) return;
  prompt.value = ''; add(value, 'user'); state.textContent = 'Wird an Codex übergeben …';
  try { await api.miniSend(value); } catch (error) { state.textContent = ''; add(String(error.message || error), 'answer'); }
}
document.querySelector('#send').onclick = send;
prompt.addEventListener('keydown', event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); send(); } });
api.onMiniFocus(() => prompt.focus());
api.onMiniOutput(data => {
  if (data.type === 'start') { current = add('', 'answer'); state.textContent = 'Codex arbeitet …'; }
  else if (data.type === 'text') { if (!current) current = add('', 'answer'); current.textContent = data.text || ''; messages.scrollTop = messages.scrollHeight; }
  else if (data.type === 'done') { if (current) current.textContent = data.text || current.textContent || 'Auftrag abgeschlossen.'; current = null; state.textContent = data.error ? 'Auftrag fehlgeschlagen' : 'Fertig'; }
  else if (data.type === 'error') { add(data.text, 'answer'); state.textContent = ''; }
});
prompt.focus();
