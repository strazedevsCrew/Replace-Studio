const fs = require('fs'), vm = require('vm'), assert = require('assert');
const source = fs.readFileSync('renderer.js', 'utf8');
const nodes = new Map();
const node = id => {
  if (!nodes.has(id)) nodes.set(id, {style: {setProperty() {}}, children: [], scrollTop: 0});
  return nodes.get(id);
};
let cursorCalls = 0, heightReads = 0, frames = new Map(), next = 1;
const context = vm.createContext({
  ta: {value: fs.readFileSync('package-lock.json','utf8'), scrollTop: 700, scrollLeft: 30},
  $: node, codeLines: node('code'), errorLines: node('errors'),
  lineH: () => {heightReads++; return 21;},
  minimapMetrics: () => ({scale:.16, offset:20, size:80, top:10, height:600}),
  syncCursorLine: () => cursorCalls++,
  cancelAnimationFrame: id => frames.delete(id),
  requestAnimationFrame: fn => {frames.set(next, fn); return next++;}
});
const helper = source.slice(source.indexOf('let cursorLineSource'), source.indexOf('let cursorWordPaint'));
const scroll = source.slice(source.indexOf('function syncEditorScroll('), source.indexOf('// Only horizontal'));
const minimap = source.slice(source.indexOf('function syncMinimap('), source.indexOf("const minimap = $('#code-minimap')"));
vm.runInContext(helper + scroll + minimap, context);
vm.runInContext('syncEditorScroll()',context);
assert.equal(cursorCalls,1); assert.equal(heightReads,1);
assert.equal(node('code').style.transform,'translate(-30px, -700px)');
assert.equal(vm.runInContext('editorLineStarts().length',context),context.ta.value.split('\n').length);
const starts = vm.runInContext('editorLineStarts()',context);
for(let i=0;i<100;i++) vm.runInContext('syncEditorScroll()',context);
assert.strictEqual(vm.runInContext('editorLineStarts()',context),starts);
context.ta.value = 'one\ntwo\n';
assert.equal(vm.runInContext('editorLineStarts().length',context),3);
vm.runInContext('scheduleEditorScrollSync(); scheduleEditorScrollSync();',context);
assert.equal(frames.size,1);
vm.runInContext('syncEditorScroll()',context); assert.equal(frames.size,0);
console.log('PASS: real lockfile, cached line index, edit invalidation, one cursor/geometry update, scroll coalescing');
