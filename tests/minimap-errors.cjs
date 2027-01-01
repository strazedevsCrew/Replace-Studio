const fs=require('fs'),vm=require('vm'),assert=require('assert');
const source=fs.readFileSync('renderer.js','utf8');
const marks=[{dataset:{line:'1'},style:{}},{dataset:{line:'1000'},style:{}}];
const nodes={'#code-minimap':{clientHeight:100},'#minimap-code':{style:{}},'#minimap-errors':{children:marks},'#minimap-viewport':{style:{}}};
nodes['#ed'] = {classList: {contains: () => false}};
nodes['#code-minimap'].style = {setProperty(key, value) { this[key] = value; }};
const context=vm.createContext({
  $:s=>nodes[s], ta:{value:'line\n'.repeat(999),scrollHeight:22000,clientHeight:500,scrollTop:0},
  lineH:()=>22, syncCursorLine() {}
});
vm.runInContext(source.slice(source.indexOf('let cursorLineSource,'),source.indexOf('let cursorWordPaint')),context);
vm.runInContext(source.slice(source.indexOf('function minimapMetrics()'),source.indexOf("const minimap =")),context);
context.syncMinimap();assert.equal(marks[0].style.top,'1.92px');assert.equal(marks[1].style.top,'96px');
context.ta.scrollTop=21500;context.syncMinimap();assert.equal(marks[0].style.top,'0px');assert(parseFloat(marks[1].style.top)<=96);
console.log('Minimap diagnostics: positions and offscreen bounds passed');
