const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const source=fs.readFileSync('renderer.js','utf8'),elements=new Map(),handlers={};
function $(id){if(!elements.has(id))elements.set(id,{hidden:false,classList:{values:new Set(),add(v){this.values.add(v)},remove(v){this.values.delete(v)},contains(v){return this.values.has(v)}},addEventListener(k,v){this[k]=v}});return elements.get(id)}
const context={$ ,matchMedia:()=>({matches:true}),document:{addEventListener(k,v){handlers[k]=v}}};vm.createContext(context);
vm.runInContext(source.slice(source.indexOf('function closeUpdateDialog()'),source.indexOf("$('#upbtn').onclick")),context);
for(const target of [$('#upcard'),$('#updismiss')]){$('#upmodal').hidden=false;$('#upmodal').click({target});assert.equal($('#upmodal').hidden,false)}
$('#upmodal').click({target:$('#upmodal')});assert.equal($('#upmodal').hidden,true);
$('#upmodal').hidden=false;handlers.keydown({key:'Escape',preventDefault(){}});assert.equal($('#upmodal').hidden,true);
context.matchMedia=()=>({matches:false});$('#upmodal').hidden=false;$('#updismiss').onclick();assert.equal($('#upmodal').classList.contains('is-closing'),true);$('#upmodal').animationend({target:$('#upmodal')});assert.equal($('#upmodal').hidden,true);
assert.equal((fs.readFileSync('index.html','utf8').match(/id="updismiss"/g)||[]).length,1);
console.log('PASS: backdrop, inside clicks, Escape, close button and animated dismissal');
