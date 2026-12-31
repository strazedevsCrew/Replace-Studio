const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const source=fs.readFileSync('renderer.js','utf8'),elements=new Map();
const $=id=>{if(!elements.has(id))elements.set(id,{hidden:false,style:{setProperty(k,v){this[k]=v}},dataset:{},setAttribute(k,v){this[k]=v},classList:{toggle(){},remove(){}},querySelector(s){return $(id+' '+s)}});return elements.get(id)};
const c={$ ,update:{},requestingUpdate:false,promptWorkPending:()=>false};vm.createContext(c);vm.runInContext(source.slice(source.indexOf('function drawUpdate()'),source.indexOf('let receivedUpdateEvent')),c);
for(const status of ['disabled','idle','checking','current','available','downloading','ready','installing','error']){c.update={status,percent:63,version:'2.0.450'};c.drawUpdate();assert.equal($('#upopen').dataset.status,status);assert.ok($('#upopen')['aria-label']);if(status==='downloading')assert.equal($('#upopen-label').textContent,'63 % geladen');}
for(const [percent,want] of [[-5,'0%'],[150,'100%'],['bad','0%']]){c.update={status:'downloading',percent};c.drawUpdate();assert.equal($('#upopen').style['--update-progress'],want)}
for(const file of ['index.html','renderer.js'])assert.ok(!fs.readFileSync(file,'utf8').includes('\uFFFD'));
console.log('PASS: nine states, progress bounds and UTF-8');
