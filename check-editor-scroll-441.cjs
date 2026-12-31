const fs = require('fs'), vm = require('vm'), assert = require('assert');
const source = fs.readFileSync('renderer.js', 'utf8');
let now = 0, id = 0, syncs = 0;
const frames = new Map(), events = {};
const ta = {scrollTop: 100, scrollHeight: 10000, clientHeight: 600,
  addEventListener(type, fn) { events[type] = fn; }};
const context = vm.createContext({ta, prefs: {}, editorReducedMotion: {matches:false},
  performance: {now: () => now}, lineH: () => 21,
  requestAnimationFrame(fn) { frames.set(++id, fn); return id; },
  cancelAnimationFrame(id) { frames.delete(id); }, syncEditorScroll(fast) {assert.equal(fast,true); syncs++;}});
vm.runInContext(source.slice(source.indexOf('let editorHorizontalFrame'), source.indexOf('function easeNewlineScroll')), context);
vm.runInContext(source.slice(source.indexOf('function handleEditorWheel'), source.indexOf("for (const type of ['keydown'")), context);
const wheel = (deltaY, extra = {}) => {
  const event = {deltaY, deltaX:0, deltaMode:0, preventDefault() {this.defaultPrevented = true;}, ...extra};
  events.wheel(event); return event;
};
const tick = (ms = 16) => { now += ms; const jobs = [...frames.values()]; frames.clear(); jobs.forEach(fn => fn(now)); };
assert(wheel(120).defaultPrevented); tick();
assert(ta.scrollTop > 100 && ta.scrollTop < 115, 'First frame must move gently, below 15px for a 120px wheel tick');
wheel(120); assert.equal(frames.size,1, 'Only one animation may run');
for (let i=0;i<60;i++) tick();
assert(Math.abs(ta.scrollTop - 232) < 1, 'Repeated ticks preserve distance');
assert.equal(frames.size,0);
wheel(120); tick(); const before = ta.scrollTop; wheel(-120); tick();
assert(ta.scrollTop < before, 'Reversal responds immediately');
vm.runInContext('stopEditorScroll()', context); assert.equal(frames.size,0);
assert(!wheel(2.5).defaultPrevented, 'Trackpad stays native');
assert(!wheel(120,{ctrlKey:true}).defaultPrevented, 'Zoom stays native');
context.prefs.reduceMotion = true; assert(!wheel(120).defaultPrevented);
context.prefs.reduceMotion = false;
ta.scrollTop = 9380; wheel(120); for(let i=0;i<60;i++) tick();
assert(ta.scrollTop <= 9400 && ta.scrollTop >= 9399, 'Clamp at document end');
wheel(-120); ta.scrollTop = 500; tick(); assert.equal(frames.size,0, 'External navigation cancels inertia');
assert(syncs > 0);
console.log('PASS: easing, accumulation, reversal, cancellation, trackpad, zoom, reduced motion, bounds and navigation');
const Module = require('module');
const cacheCheck = new Module(__filename);
cacheCheck.filename = __filename; cacheCheck.paths = module.paths;
const previousCheck = fs.readFileSync('check-editor-scroll-438.cjs', 'utf8');
cacheCheck._compile(previousCheck.slice(0, previousCheck.indexOf("require('./check-editor-scroll-434.cjs');")), __filename);
console.log('PASS: 300 lockfile scroll events without full-text reads, word scans or line queries');
