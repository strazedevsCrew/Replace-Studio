'use strict';
// Import settings from earlier app names once, without overwriting current values.
if (localStorage.getItem('replace-studio-settings-migrated') !== '1') {
for (const [oldKey, newKey] of [["yekeez-accent","replace-studio-accent"],["yekeez-side-width","replace-studio-side-width"],["yekeez-chat-width","replace-studio-chat-width"],["programmer-preferences","replace-studio-preferences"],["programmer-terminal-history","replace-studio-terminal-history"]]) {
  if (localStorage.getItem(newKey) === null && localStorage.getItem(oldKey) !== null) {
    localStorage.setItem(newKey, localStorage.getItem(oldKey));
  }
}
localStorage.setItem('replace-studio-settings-migrated', '1');
}
const preferenceDefaults = {
  language: 'de', startup: 'last', newWindow: false, confirmClose: false,
  theme: 'dark', accent: '', brightness: 100, uiFont: 'system', uiSize: 13, density: 'comfortable', logoAnimation: true, windowStyle: 'custom',
  editorFont: 'IBM Plex Mono', editorSize: 27, lineHeight: 40, indent: '2', wrap: false, minimap: true, lineNumbers: true, bracketColors: true, cursor: 'text', formatSave: true, whitespace: false,
  autoSave: '600', excluded: 'node_modules, .git, dist, .DS_Store, __pycache__', eol: 'preserve', encoding: 'utf8', trash: true,
  responseLanguage: 'Deutsch', instructions: '', projectInstructions: {}, confirmTask: false, maxDuration: 0, parallel: false, proposal: false,
  shell: 'powershell', terminalSize: 12, terminalDirectory: '', terminalHistory: true,
  gitName: '', gitEmail: '', gitFetch: false, gitSuggest: true, gitDecorations: true,
  notifications: true, sound: false, backgroundOnly: true,
  saveChats: true, retentionDays: 0, restrictFolders: true, secretWarning: true,
  miniShortcut: 'Control+Alt+Y', shortcuts: {}, highContrast: false, screenreader: false, reduceMotion: false, largeText: false,
  updateChannel: 'latest', updateUrl: '', pluginDirectory: ''
};
const preferenceValues = { ...preferenceDefaults };
preferenceValues.editorSize = Number(localStorage.getItem('cn_fs_v3')) || preferenceDefaults.editorSize;
preferenceValues.density = localStorage.getItem('cn_appearance_compact') === 'true' ? 'compact' : 'comfortable';
try { Object.assign(preferenceValues, JSON.parse(localStorage.getItem('replace-studio-preferences') || '{}')); } catch {}
// Earlier versions persisted JetBrains Mono as the editor's fixed default.
if (preferenceValues.editorFont === 'JetBrains Mono') preferenceValues.editorFont = preferenceDefaults.editorFont;
if (localStorage.getItem('replace-studio-editor-typography-migrated') !== '1') {
  if (preferenceValues.editorSize === 14) preferenceValues.editorSize = preferenceDefaults.editorSize;
  if (preferenceValues.lineHeight === 23 && preferenceValues.editorSize === preferenceDefaults.editorSize) {
    preferenceValues.lineHeight = preferenceDefaults.lineHeight;
  }
  saveLocalPreferences();
  localStorage.setItem('replace-studio-editor-typography-migrated', '1');
}
window.appPreferences = preferenceValues;
const shortcutDefaults = { files: 'Control+p', commands: 'Control+Shift+p', search: 'Control+f', projectSearch: 'Control+Shift+f', terminal: 'Control+j', line: 'Control+g', save: 'Control+s' };
const systemLightTheme = matchMedia('(prefers-color-scheme: light)');
function applyTheme() {
  const { theme, highContrast } = preferenceValues;
  const light = !highContrast && (theme === 'light' || theme === 'system' && systemLightTheme.matches);
  document.body.classList.toggle('pref-light', light);
}
function applyPreferences() {
  const s = document.documentElement.style, body = document.body;
  applyTheme();
  body.classList.toggle('compact-layout', preferenceValues.density === 'compact');
  for (const key of ['highContrast','reduceMotion','whitespace','screenreader']) body.classList.toggle('pref-' + key, !!preferenceValues[key]);
  body.classList.toggle('pref-static-logo', !preferenceValues.logoAnimation);
  document.documentElement.dataset.uiFont = preferenceValues.uiFont;
  if (preferenceValues.editorFont === preferenceDefaults.editorFont) s.removeProperty('--editor-mono');
  else s.setProperty('--editor-mono', '"' + preferenceValues.editorFont + '", var(--mono)');
  s.setProperty('--fs', preferenceValues.editorSize + 'px'); s.setProperty('--lh', Math.max(preferenceValues.lineHeight, preferenceValues.editorSize + 2) + 'px');
  s.setProperty('--pref-ui-size', (preferenceValues.uiSize + (preferenceValues.largeText ? 3 : 0)) + 'px');
  document.querySelector('main').style.filter = preferenceValues.brightness === 100 ? '' : `brightness(${preferenceValues.brightness}%)`;
  if (preferenceValues.accent) { s.setProperty('--accent-choice', preferenceValues.accent); localStorage.setItem('replace-studio-accent', preferenceValues.accent); }
  for (const id of ['ta','code-lines','minimap-code']) { const node = document.getElementById(id); node.style.tabSize = preferenceValues.indent === '4' ? '4' : '2'; }
  document.getElementById('ta').style.cursor = preferenceValues.cursor;
  document.getElementById('code-minimap').hidden = !preferenceValues.minimap;
  document.getElementById('ln').hidden = !preferenceValues.lineNumbers || preferenceValues.wrap;
  body.classList.toggle('pref-no-lines', !preferenceValues.lineNumbers || preferenceValues.wrap); body.classList.toggle('pref-no-minimap', !preferenceValues.minimap);
  // Textarea and highlight layer must wrap identically.
  body.classList.toggle('pref-wrap', preferenceValues.wrap);
  document.getElementById('code-minimap').hidden = !preferenceValues.minimap || preferenceValues.wrap;
  document.getElementById('tout').style.fontSize = preferenceValues.terminalSize + 'px';
  document.getElementById('ta').setAttribute('aria-label', 'Code-Editor');
  document.getElementById('ta').style.webkitTextFillColor = preferenceValues.screenreader ? 'var(--code-fg)' : '';
  document.getElementById('code-view').setAttribute('aria-hidden', 'true');
  document.getElementById('st').setAttribute('aria-live', preferenceValues.screenreader ? 'polite' : 'off');
  window.dispatchEvent(new Event('preferences-applied'));
}
function saveLocalPreferences() {
  localStorage.setItem('replace-studio-preferences', JSON.stringify(preferenceValues));
}
function persistPreferences() {
  saveLocalPreferences();
  applyPreferences();
}
systemLightTheme.addEventListener('change', applyTheme);
