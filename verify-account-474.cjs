const fs=require('fs'),vm=require('vm'),assert=require('assert');
const source=fs.readFileSync('renderer.js','utf8');
let pending=[],button={setAttribute(k,v){this[k]=v},focus(){this.focused=true}};
let menu={hidden:true,inert:false,animate(frames,options){let resolve,reject;const motion={frames,options,finished:new Promise((a,b)=>{resolve=a;reject=b}),cancel(){reject(Error('cancelled'))},finish:resolve};pending.push(motion);return motion}};
const context=vm.createContext({accountMenu:menu,$:()=>button,prefs:{reduceMotion:false},matchMedia:()=>({matches:false}),getComputedStyle:()=>({opacity:'.5',transform:'matrix(1,0,0,1,0,4)'})});
vm.runInContext(source.slice(source.indexOf('let accountMenuOpen ='),source.indexOf('function drawAccountMenu()')),context);
(async()=>{
vm.runInContext('setAccountMenuOpen(true)',context);assert(!menu.hidden);assert.equal(button['aria-expanded'],'true');
pending.at(-1).finish();await new Promise(setImmediate);
vm.runInContext('closeAccountMenu(true)',context);assert(!menu.hidden);assert(menu.inert);assert(button.focused);
vm.runInContext('setAccountMenuOpen(true)',context);pending.at(-1).finish();await new Promise(setImmediate);assert(!menu.hidden);assert(!menu.inert);
vm.runInContext('closeAccountMenu()',context);pending.at(-1).finish();await new Promise(setImmediate);assert(menu.hidden);
vm.runInContext('prefs.reduceMotion=true;setAccountMenuOpen(true);closeAccountMenu()',context);assert(menu.hidden);
console.log('PASS: animated open/close, interrupted close/reopen, focus, inert and reduced motion');
})().catch(e=>{console.error(e);process.exitCode=1});
