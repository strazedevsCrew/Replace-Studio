const fs = require('fs'), vm = require('vm'), assert = require('assert');
const source = fs.readFileSync('renderer.js','utf8');
const nodes = new Map();
function node() { return {children:[],style:{},classList:{toggle(){},remove(){}},replaceChildren(...items){this.children=items.flatMap(x=>x.children||[x]);},append(x){this.children.push(x)},removeAttribute(){}}; }
const ta={value:'const item = 123;\n'.repeat(100000),scrollTop:0,clientHeight:700};
const context={ta,active:'big.js',lineH:()=>22,cursorVisualRow:0,document:{createDocumentFragment:node},el:(tag,cls,text)=>({...node(),textContent:text}),$:id=>{if(!nodes.has(id))nodes.set(id,node());return nodes.get(id)},codeLines:node(),errorLines:node(),errorFix:{},editorPaintCache:new Map(),fileDiagnosticCache:new Map(),CSS:{},syncEditorScroll(){},cursorWordPaint:null};
vm.createContext(context);
vm.runInContext(source.slice(source.indexOf('function largeEditorSource('),source.indexOf('let cursorWordPaint =')),context);
const start=performance.now();
for(let i=0;i<100;i++){
  ta.value=ta.value.slice(0,-1);ta.scrollTop=i*17000;
  vm.runInContext('paintEditor()',context);
  assert(nodes.get('#ln').children.length<=42);
  assert.equal(context.codeLines.textContent,'');
}
assert.equal(context.fileDiagnosticCache.get('big.js').count,0);
assert(Number(nodes.get('#ln').children[0].textContent)>70000);
ta.value='a\nb\n';ta.scrollTop=0;vm.runInContext('paintEditorViewport()',context);
assert.deepEqual(nodes.get('#ln').children.map(x=>x.textContent),['1','2','3']);
console.log(JSON.stringify({edits:100,lines:100000,maxGutterNodes:42,durationMs:Math.round(performance.now()-start),deletionAndViewport:'passed'}));
