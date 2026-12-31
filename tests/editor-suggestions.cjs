const fs = require('fs'), vm = require('vm'), assert = require('assert');
const source = fs.readFileSync('renderer.js', 'utf8');
const context = vm.createContext({});
vm.runInContext(source.slice(source.indexOf('function htmlAttributeFixes('), source.indexOf('const errorFix =')), context);
const fixes = text => context.editorFixes(text, 'html');
for (const input of ['<div class', '<div class=', '<div class = ']) {
  const fix = fixes(input).get(1);
  assert.equal(fix.corrected, '<div class="">\n</div>');
  assert.equal(fix.caret, 12);
}
assert.equal(fixes('<docment').get(1).corrected, '<!DOCTYPE html>');
assert.equal(fixes('<spn>Hello</spn>').get(1).corrected, '<span>Hello</spn>');
assert.equal(fixes('\n<buton>OK</buton>').get(2).corrected, '<button>OK</buton>');
assert.equal(fixes('<div class"card">').get(1).corrected, '<div class="card">\n</div>');
assert.equal(fixes('<body>\n  <div class="card">\n</body>').get(2).corrected, '  <div class="card">\n  </div>\n');
assert.equal(fixes('<section>\n  <div>\n    <span>').get(1).corrected, '<section>\n  <div>\n    <span>\n    </span>\n  </div>\n</section>');
assert.equal(fixes('<div>\n  <span></span>\n</div>').size, 0);
assert.equal(fixes('<input type="text">').size, 0);
assert.equal(fixes('<div class="card"').get(1).corrected, '<div class="card">\n</div>');
for (const text of ['<div></div>', '<my-widget></my-widget>', '<!-- <buton> -->', '<script>const s = "<buton>";</script>', '<style>/* <buton> */</style>']) assert.equal(fixes(text).size, 0, text);
assert.equal(context.editorFixes('<buton>', 'xml').size, 0);
console.log('Editor suggestion regressions passed.');
