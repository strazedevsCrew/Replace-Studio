const fs = require('fs'), vm = require('vm'), assert = require('assert');
const source = fs.readFileSync('renderer.js', 'utf8');
assert(!source.includes("ta.addEventListener('wheel'"), 'Wheel must remain native');
assert(!source.includes('function animateEditorScroll'), 'No competing spring animation');
let syncs = 0;
const context = vm.createContext({ta: {}, syncEditorScroll: () => syncs++, hideSuggestions() {}});
vm.runInContext(source.match(/ta\.onscroll = .*;/)[0], context);
for (let i = 0; i < 100; i++) {
  context.ta.scrollTop = i * 50;
  context.ta.onscroll();
  assert.equal(syncs, i + 1, 'Layers must sync within the scroll event');
}
require('./check-editor-scroll-433.cjs');
console.log('PASS: native wheel, no spring, immediate native scroll synchronization');
