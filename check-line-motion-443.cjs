const fs = require('fs'), vm = require('vm'), assert = require('assert');
const source = fs.readFileSync('renderer.js', 'utf8');
let animations = [], cancelled = 0;
const marker = { style: {}, animate(frames, options) { animations.push({ frames, options }); return { cancel() { cancelled++; } }; } };
const minimap = { style: {} };
const context = { editorViewportFirst: 0, active: 'a', ta: { selectionStart: 0, selectionEnd: 0, scrollTop: 0 },
  prefs: {}, editorReducedMotion: { matches: false }, syncCursorWord() {},
  editorLineStarts() {}, cursorLineStarts: [0, 2, 4],
  $: id => id === '#cursor-line' ? marker : id === '#minimap-cursor' ? minimap : { children: [], querySelector() {} },
  getComputedStyle: () => ({ translate: '0 -8px' }) };
vm.createContext(context);
vm.runInContext(source.slice(source.indexOf('let cursorVisualRow ='), source.indexOf('function syncEditorScroll(')), context);
const sync = scrolling => vm.runInContext(`syncCursorLine({scale: .16, offset: 0, height: 500}, 22, ${!!scrolling})`, context);
sync(); assert.equal(animations.length, 0);
context.ta.selectionEnd = 2; sync();
assert.equal(animations[0].frames[0].translate, '0 -22px');
context.ta.scrollTop = 10; sync(true);
assert.equal(marker.style.transform, 'translateY(24px)');
assert.equal(animations.length, 1);
context.ta.selectionEnd = 0; sync();
assert.equal(animations[1].frames[0].translate, '0 14px');
assert.equal(cancelled, 1);
context.active = 'b'; context.ta.selectionEnd = 4; sync(); assert.equal(animations.length, 2);
context.prefs.reduceMotion = true; context.ta.selectionEnd = 0; sync(); assert.equal(animations.length, 2);
context.active = null; sync(); assert(marker.hidden);
console.log('Line motion passed: first render, row change, scrolling alignment, reversal continuity, file switch, reduced motion, close.');
