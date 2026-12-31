const fs = require('fs'), vm = require('vm'), assert = require('assert');
const source = fs.readFileSync('renderer.js', 'utf8');
function element(_, classes = '') {
  const names = new Set(classes.split(' '));
  return { children: [], classList: { contains: n => names.has(n), toggle(n, on) { on ? names.add(n) : names.delete(n); } },
    querySelector(s) { return this.children.find(n => n.classList.contains(s.slice(1))) || null; },
    insertBefore(n) { this.children.push(n); }, setAttribute() {} };
}
const context = vm.createContext({ window: {}, files: { 'style.css': 'a {', 'test.json': '{' }, dirtyFiles: new Set(['style.css']), el: element, htmlAttributeFixes: () => new Map() });
vm.runInContext(source.slice(source.indexOf('function syntaxErrors('), source.indexOf('function paintEditor()')), context);
const tab = element('div', 'tab'), row = element('div', 'row');
context.tab = tab; context.row = row;
vm.runInContext("decorateFileProblems(tab, 'style.css'); decorateFileProblems(row, 'style.css')", context);
assert(tab.classList.contains('has-errors')); assert(row.classList.contains('has-errors'));
assert(tab.classList.contains('is-dirty')); assert.equal(tab.children[0].textContent, '1');
context.files['style.css'] = 'a {}'; context.dirtyFiles.clear();
vm.runInContext("decorateFileProblems(tab, 'style.css'); decorateFileProblems(row, 'style.css')", context);
assert(!tab.classList.contains('has-errors')); assert(!row.classList.contains('has-errors')); assert(tab.children[0].hidden); assert(!tab.classList.contains('is-dirty'));
vm.runInContext("decorateFileProblems(row, 'test.json')", context); assert(row.classList.contains('has-errors'));
delete context.files['test.json']; vm.runInContext("decorateFileProblems(row, 'test.json')", context); assert(!row.classList.contains('has-errors'));
console.log('File problem checks passed: tab/tree counts, correction, dirty/save state, JSON, removed file.');
