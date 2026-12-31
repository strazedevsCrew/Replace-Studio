const fs = require('fs'), vm = require('vm'), assert = require('assert');
const source = fs.readFileSync('renderer.js', 'utf8');
const highlights = new Map();
let nodes = [];
const context = { CSS: { highlights }, active: 'test.html', ta: {}, codeLines: {}, NodeFilter: { SHOW_TEXT: 4 },
  Highlight: class extends Set {}, document: {
    createTreeWalker() { let i = 0; return { nextNode() { this.currentNode = nodes[i++]; return !!this.currentNode; } }; },
    createRange() { return { setStart(n, o) { this.start = n.offset + o; }, setEnd(n, o) { this.end = n.offset + o; } }; }
  } };
vm.createContext(context);
vm.runInContext(source.slice(source.indexOf('let cursorWordPaint ='), source.indexOf('function syncCursorLine()')), context);
function check(text, cursor, expected, ext = 'html', end = cursor) {
  context.active = 'test.' + ext;
  Object.assign(context.ta, { value: text, selectionStart: cursor, selectionEnd: end });
  nodes = [...text].map((c, offset) => ({ length: c.length, offset }));
  vm.runInContext('cursorWordPaint = null; syncCursorWord()', context);
  assert.deepEqual([...(highlights.get('cursor-word') || [])].map(r => text.slice(r.start, r.end)), expected);
  assert.equal(context.ta.selectionStart, cursor); assert.equal(context.ta.selectionEnd, end);
}
check('.patient-login-page {} class="patient-login-page other" .patient-login-page-more {}', 5, ['patient-login-page', 'patient-login-page']);
check('const name = name + surname; Name;', 8, ['name', 'name'], 'js');
check('a-b a', 0, ['a', 'a'], 'js');
check('name name', 0, ['name', 'name'], 'js', 4);
check('name name', 1, [], 'js', 4);
check('name name', 5, ['name', 'name'], 'js');
check('name  name', 5, [], 'js');
check('größe größe groß', 2, ['größe', 'größe']);
console.log('Word highlights passed: repeated names, CSS/HTML hyphens, JS operators, selection, Unicode, whitespace, split syntax nodes, caret preserved.');
