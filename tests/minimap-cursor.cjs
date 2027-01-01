const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync('renderer.js', 'utf8');
const nodes = Object.fromEntries(['cursor-line','minimap-cursor','code-minimap','minimap-code','minimap-errors','minimap-viewport'].map(id => [id, {style:{}, children:[], clientHeight:500}]));
const ta = {value:Array.from({length:200}, (_,i)=>`line ${i+1}`).join('\n'),selectionEnd:0,selectionStart:0,scrollTop:0,scrollHeight:4024,clientHeight:500};
nodes.ed = {classList: {contains: () => false}};
nodes.ln = {children: [], querySelector: () => null};
nodes['code-minimap'].style.setProperty = function (key, value) { this[key] = value; };
const context = vm.createContext({
  ta, active:'test.cjs', $:s=>nodes[s.slice(1)], syncCursorWord(){}, lineH:()=>20,
  cursorLineSource:null, cursorLineStarts:[], cursorVisualRow:0, cursorLineMotion:null,
  cursorLineFile:null, editorViewportFirst:0, editorReducedMotion:{matches:true}
});
for (const name of ['editorLineStarts','syncCursorLine','minimapMetrics','syncMinimap']) {
 const start = source.indexOf(`function ${name}(`);
 const end = source.indexOf('\n}',start)+2;
 vm.runInContext(source.slice(start,end),context);
}
function line(n) {ta.selectionEnd=ta.value.split('\n').slice(0,n-1).join('\n').length+(n>1?1:0);context.syncCursorLine();}
line(26);assert.equal(nodes['minimap-cursor'].style.top,'81.92px');assert.equal(nodes['minimap-cursor'].hidden,false);
line(1);assert.equal(nodes['minimap-cursor'].style.top,'1.92px');
ta.selectionStart=ta.value.length;ta.selectionDirection='backward';ta.selectionStart=ta.value.indexOf('line 26');context.syncCursorLine();assert.equal(nodes['minimap-cursor'].style.top,'81.92px');
ta.selectionDirection='none';line(200);assert.equal(nodes['minimap-cursor'].hidden,true);
ta.scrollTop=3524;context.syncMinimap();assert.equal(nodes['minimap-cursor'].hidden,false);assert.ok(parseFloat(nodes['minimap-cursor'].style.top)<500);
context.active=null;context.syncCursorLine();assert.equal(nodes['minimap-cursor'].hidden,true);
console.log('Minimap cursor: line 26, backward selection, scrolling and no file passed.');
