const fs = require('fs'), vm = require('vm'), assert = require('assert/strict');
const source = fs.readFileSync('renderer.js', 'utf8');
const classes = new Set(), events = {}, win = {}, frames = new Map();
let next = 0, writes = 0, width = 380, saved, captured = false;
const handle = {
  classList: { add: x => classes.add(x), remove: x => classes.delete(x) },
  addEventListener: (type, fn) => events[type] = fn,
  setAttribute() {}, blur() {},
  setPointerCapture() { captured = true; }, hasPointerCapture() { return captured; },
  releasePointerCapture() { captured = false; events.lostpointercapture({type:'lostpointercapture',pointerId:1}); }
};
const context = { document: {body:{classList:handle.classList}}, window:{addEventListener:(t,f)=>win[t]=f},
  $: () => ({style:{setProperty(k,v){writes++;width=parseFloat(v);}}}),
  requestAnimationFrame:f=>{frames.set(++next,f);return next;}, cancelAnimationFrame:id=>frames.delete(id) };
vm.createContext(context);
vm.runInContext(source.slice(source.indexOf('function bindPaneResize('), source.indexOf('bindPaneResize(sideResizer,')), context);
context.bindPaneResize(handle, {getBoundingClientRect:()=>({width})}, 'chat', 260, ()=>800, (w,p)=>{width=w;saved=p;});
const emit=(type,x=500)=>events[type]({type,clientX:x,pointerId:1,button:0,preventDefault(){}});
emit('pointerenter');emit('pointerdown');
for(let x=499;x>=400;x--) emit('pointermove',x);
assert.equal(writes,0);assert.equal(frames.size,1);
const callbacks=[...frames.values()];frames.clear();callbacks.forEach(f=>f());
assert.equal(writes,1);assert.equal(width,480);
emit('pointerup',390);assert.equal(width,490);assert(saved);assert(!classes.has('resizing-chat'));assert(!classes.has('resize-hover'));assert(!captured);
emit('pointerdown');emit('pointermove',450);emit('lostpointercapture');assert(!classes.has('resizing-chat'));assert.equal(frames.size,0);
emit('pointerdown');win.blur({type:'blur'});assert(!classes.has('resizing-chat'));
console.log('Pane resize: input coalescing, final position, capture loss and window blur passed');
