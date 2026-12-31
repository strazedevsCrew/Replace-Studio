const fs = require('fs'), vm = require('vm'), assert = require('assert');
const source = fs.readFileSync('renderer.js', 'utf8');
const handlers = {}, fields = { '#q': { value: 'Entwurf', focus() {}, setSelectionRange() {} } };
let menu, clipboard = '', replacement, opened = false;
function node(tag, cls, text) {
  return { tag, text, children: [], style: {}, offsetWidth: 288, offsetHeight: 330,
    setAttribute() {}, append(...children) { this.children.push(...children); },
    querySelectorAll() { return this.children.filter(n => n.tag === 'button' && !n.disabled); },
    querySelector() { return this.querySelectorAll()[0]; }, focus() { context.document.activeElement = this; } };
}
const ta = { value: 'abc DEF xyz', selectionStart: 4, selectionEnd: 7, focus() {},
  addEventListener(name, fn) { handlers[name] = fn; }, setSelectionRange(s, e) { this.selectionStart = s; this.selectionEnd = e; },
  getBoundingClientRect() { return { left: 20, top: 20 }; }, dispatchEvent() {} };
const context = { ta, active: 'test.js', el: node, $: id => fields[id], innerWidth: 800, innerHeight: 600,
  closeFileMenu() { menu = null; }, hideSuggestions() {}, say: text => { throw Error(text); }, errMsg: String,
  navigator: { clipboard: { async writeText(text) { clipboard = text; }, async readText() { return clipboard; } } },
  setCodexOpen() { opened = true; }, autoH() {}, ask(label, cb) { replacement = cb; }, openFind() {}, formatEditor() {}, Event: class {},
  document: { body: { append(m) { menu = m; } }, execCommand(cmd, _, text) {
    const { selectionStart: s, selectionEnd: e } = ta;
    ta.value = ta.value.slice(0, s) + (cmd === 'delete' ? '' : text) + ta.value.slice(e);
  } } };
vm.createContext(context);
vm.runInContext(source.slice(source.indexOf('let editorSelection ='), source.indexOf("ta.addEventListener('select', syncCursorLine)")), context);
function open() {
  ta.value = 'abc DEF xyz'; ta.setSelectionRange(4, 7);
  handlers.pointerdown({ button: 2, preventDefault() {} });
  ta.setSelectionRange(9, 9); // Native right click must not lose the previous selection.
  handlers.contextmenu({ preventDefault() {}, stopPropagation() {}, clientX: 790, clientY: 590 });
  assert.equal(ta.selectionStart, 4); assert.equal(ta.selectionEnd, 7);
  assert.equal(menu.style.left, '504px'); assert.equal(menu.style.top, '262px');
}
async function click(label) { const b = menu.children.find(n => n.children?.[0]?.text === label); assert(b && !b.disabled); await b.onclick(); }
(async () => {
  open(); await click('Kopieren'); assert.equal(clipboard, 'DEF'); assert.equal(ta.value, 'abc DEF xyz');
  open(); await click('Ausschneiden'); assert.equal(clipboard, 'DEF'); assert.equal(ta.value, 'abc  xyz');
  open(); await click('Löschen'); assert.equal(ta.value, 'abc  xyz');
  open(); clipboard = 'neu'; await click('Einfügen'); assert.equal(ta.value, 'abc neu xyz');
  open(); await click('Ersetzen …'); replacement('  neu\n'); assert.equal(ta.value, 'abc   neu\n xyz');
  open(); await click('Codex fragen'); assert(opened); assert(fields['#q'].value.startsWith('Entwurf\n\n')); assert(fields['#q'].value.includes('DEF'));
  open(); await click('Ersetzen …'); ta.value = 'changed'; replacement('unsafe'); assert.equal(ta.value, 'changed');
  open(); menu.onkeydown({ key: 'Escape', preventDefault() {} }); assert.equal(menu, null); assert.equal(ta.selectionStart, 4);
  console.log('Editor context menu passed: selection preservation, clipboard, delete, replacement, chat draft, stale edits, Escape and viewport bounds.');
})().catch(e => { console.error(e); process.exitCode = 1; });
