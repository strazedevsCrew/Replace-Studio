const fs = require('fs'), vm = require('vm'), assert = require('assert');
const source = fs.readFileSync('renderer.js', 'utf8');
const nodes = new Map();
let wordChecks = 0, textReads = 0, lineQueries = 0;
const node = id => {
  if (!nodes.has(id)) nodes.set(id, { matches() { return false; }, classList: {contains() {return false;}}, style: {setProperty() {}}, children: [], querySelector() { lineQueries++; return null; } });
  return nodes.get(id);
};
const lockfile = fs.readFileSync('package-lock.json', 'utf8');
const ta = {get value() {textReads++; return lockfile;}, selectionStart: 500, selectionEnd: 500, scrollTop: 0, scrollLeft: 0};
const context = vm.createContext({editorViewportFirst:0, ta, active: 'package-lock.json', $: node,
  syncCursorWord() {wordChecks++;}, lineH: () => 21,
  minimapMetrics: () => ({scale:.16, offset:0, height:600, size:80, top:0}),
  cancelAnimationFrame() {}, codeLines: node('code'), errorLines: node('errors')});
vm.runInContext(source.slice(source.indexOf('let cursorLineSource'), source.indexOf('let cursorWordPaint')), context);
vm.runInContext(source.slice(source.indexOf('let cursorVisualRow'), source.indexOf('let editorScrollSyncFrame')), context);
vm.runInContext('let editorScrollSyncFrame = 0;', context);
vm.runInContext(source.slice(source.indexOf('function syncMinimap('), source.indexOf("const minimap = $('#code-minimap')")), context);
vm.runInContext('syncEditorScroll()', context);
const reads = textReads, checks = wordChecks, queries = lineQueries;
for (let i = 0; i < 300; i++) {ta.scrollTop = i * 17; vm.runInContext('syncEditorScroll(true)', context);}
assert.equal(textReads, reads, 'Scrolling must not read the entire textarea');
assert.equal(wordChecks, checks, 'Scrolling must not scan word highlights');
assert.equal(lineQueries, queries, 'Scrolling must not query thousands of line numbers');
assert.equal(node('code').style.transform, 'translate(0px, -5083px)');
assert(!node('#cursor-line').style.transform.includes('NaN'));
assert(!source.includes("addEventListener('selectionchange', syncCursorLine)"), 'DOM events must not be interpreted as minimap metrics');
require('./check-editor-scroll-434.cjs');
console.log('PASS: 300 lockfile scroll events without text scans or line queries; finite cursor geometry');
