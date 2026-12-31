const fs = require('fs'), vm = require('vm'), assert = require('assert');
const source = fs.readFileSync('renderer.js', 'utf8');
let panel;
const calls = [], button = { getBoundingClientRect: () => ({left:20,top:600}), setAttribute() {} };
function el(tag, cls, text) { return {tag, cls, text, children:[], style:{}, offsetWidth:320, append(...items) {this.children.push(...items)}, setAttribute() {}, addEventListener() {}}; }
const context = {mnuButton:null, mnu:null, el, icon:()=>({}), closeMenu:()=>calls.push('close'), pickContext:kind=>calls.push(kind), ask(){}, appendToDraft(){}, planMode:false, setPlanMode(){}, openSketch(){}, document:{body:{append:p=>panel=p}}, innerHeight:800, innerWidth:1000, prefs:{reduceMotion:true}, $:()=>button};
vm.createContext(context);
vm.runInContext(source.slice(source.indexOf('function composerAddMenu()'), source.indexOf("$('#composer-add').onclick")), context);
context.composerAddMenu();
const rows = panel.children.filter(row=>row.tag === 'button');
assert.deepEqual(rows.map(row=>row.children[1].text), ['Dateien hinzufügen','Ziel','Planmodus','Zeichnen']);
rows[0].onclick();
assert.deepEqual(calls, ['close','close','files']);
JSON.parse(fs.readFileSync('release-notes.json','utf8'));
for (const file of ['renderer.js','release-notes.json']) assert(!fs.readFileSync(file,'utf8').includes('\ufffd'));
console.log('PASS: four actions; direct files callback; menu closes; JSON and UTF-8');
