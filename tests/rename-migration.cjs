const assert = require('assert/strict'), fs = require('fs'), vm = require('vm'), path = require('path'), os = require('os');
const preferences = fs.readFileSync('preferences.js','utf8').split('const preferenceDefaults')[0];
const values = new Map([['yekeez-accent','#123456'],['yekeez-side-width','280'],['programmer-preferences','{"editorSize":17}'],['programmer-terminal-history','["hello"]'],['replace-studio-side-width','320']]);
const localStorage = { getItem: k => values.get(k) ?? null, setItem: (k,v) => values.set(k,v) };
vm.runInNewContext(preferences,{localStorage});
assert.equal(values.get('replace-studio-accent'),'#123456');
assert.equal(values.get('replace-studio-side-width'),'320');
assert.equal(values.get('replace-studio-preferences'),'{"editorSize":17}');
values.delete('replace-studio-terminal-history');vm.runInNewContext(preferences,{localStorage});assert(!values.has('replace-studio-terminal-history'));
const root=fs.mkdtempSync(path.join(os.tmpdir(),'replace-studio-migration-'));
try {
 const old=path.join(root,'Programmer');fs.mkdirSync(old);fs.writeFileSync(path.join(old,'settings.json'),'preserved');
 const src=fs.readFileSync('main.js','utf8');const block=src.slice(src.indexOf('const previousUserData'),src.indexOf("const DiscordRPC"));
 const context={process:{env:{}},crypto:require("node:crypto"),path,existsSync:fs.existsSync,cpSync:fs.cpSync,renameSync:fs.renameSync,rmSync:fs.rmSync,app:{getPath:()=>root,setName:()=>{},setPath:()=>{}}};
 vm.runInNewContext(block,context);const current=path.join(root,'Replace Studio','settings.json');assert.equal(fs.readFileSync(current,'utf8'),'preserved');
 fs.writeFileSync(current,'new');vm.runInNewContext(block,{...context});assert.equal(fs.readFileSync(current,'utf8'),'new');
 assert(fs.existsSync(path.join(old,'settings.json')));
} finally {fs.rmSync(root,{recursive:true,force:true});}
const pkg=require('../package.json');const {UUID}=require('builder-util-runtime');assert.equal(pkg.build.nsis.guid,UUID.v5('de.yekeez.app',UUID.parse('50e065bc-3134-11e6-9bab-38c9862bdaf3')));
assert.equal(pkg.build.appId,'de.replacestudio.app');
console.log('Profile, settings, repeat startup and installer identity migration passed.');

assert.equal(pkg.name, 'nodus');
assert.equal(pkg.build.productName, 'Nodus');
assert.equal(pkg.build.nsis.shortcutName, 'Nodus');
assert.equal(pkg.build.nsis.artifactName, 'Nodus-Setup-${version}.exe');
