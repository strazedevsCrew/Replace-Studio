const fs=require('fs'),vm=require('vm'),assert=require('assert');
const source=fs.readFileSync('renderer.js','utf8');
const fn=source.slice(source.indexOf('function syncMinimap('),source.indexOf('const minimap ='));
let value='',large=true; const nodes={};
for(const id of ['#code-minimap','#minimap-code','#minimap-errors','#minimap-viewport'])nodes[id]={textContent:'',children:[],style:{setProperty(){}},classList:{contains:()=>large}};
nodes['#ed']=nodes['#code-minimap'];
const ctx={$:id=>nodes[id],ta:{get value(){return value}},lineH:()=>22,syncCursorLine(){},editorLineStarts:()=>{const a=[0];for(let i=0;i<value.length;i++)if(value[i]==='\n')a.push(i+1);return a},cursorLineStarts:[]};
vm.createContext(ctx);vm.runInContext(fn,ctx);
for(const text of [fs.readFileSync('release-history.json','utf8'),'const row = 123;\n'.repeat(100000),'x'.repeat(200000)]){
value=text;for(const offset of [0,Math.max(0,(text.split('\n').length*22-800)*.16)]){
ctx.syncMinimap({scale:.16,offset,size:100,top:0,height:800},22);
assert(nodes['#minimap-code'].textContent.length>0);assert(nodes['#minimap-code'].textContent.length<29000);
}}
large=false;nodes['#minimap-code'].textContent='small';ctx.syncMinimap({scale:.16,offset:0,size:100,top:0,height:800},22);assert.equal(nodes['#minimap-code'].textContent,'small');
assert(!fs.readFileSync('index.html','utf8').includes('#ed.large-file #minimap-code{display:none}'));
console.log('PASS: release history, 100000 lines, long line, top/bottom, small-file transition');
