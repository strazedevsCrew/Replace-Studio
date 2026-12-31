const fs = require('fs'), vm = require('vm'), assert = require('assert');
const source = fs.readFileSync('renderer.js', 'utf8');
let frame, now = 0;
const ta = { value: 'long line\n  ', selectionStart: 12, scrollLeft: 0, clientWidth: 600 };
const context = { ta, prefs: {}, editorReducedMotion: { matches: false }, selectionMeasure: { style: {}, getBoundingClientRect() { return { width: this.textContent.length * 8 }; } }, getComputedStyle: () => ({ paddingLeft: '14', paddingRight: '100' }), performance: { now: () => now }, syncEditorScroll() {}, cancelAnimationFrame() { frame = null; }, requestAnimationFrame(fn) { frame = fn; return 1; } };
vm.createContext(context);
vm.runInContext('let editorHorizontalFrame = 0;\n' + source.slice(source.indexOf('function easeNewlineScroll('), source.indexOf('function animateEditorScroll(')), context);
vm.runInContext('easeNewlineScroll(500)', context);
assert.equal(ta.scrollLeft, 500);
frame(90); assert(ta.scrollLeft > 4 && ta.scrollLeft < 500);
frame(180); assert.equal(ta.scrollLeft, 4);
ta.value = ' '.repeat(100); ta.selectionStart = 100;
vm.runInContext('easeNewlineScroll(500)', context);
frame(180); assert.equal(ta.scrollLeft, 500); // Visible indentation preserves viewport.
context.prefs.reduceMotion = true;
ta.value = '\n'; ta.selectionStart = 1;
vm.runInContext('easeNewlineScroll(500)', context); assert.equal(ta.scrollLeft, 0); assert.equal(frame, null);
console.log('Newline scroll passed: gradual monotonic return, stable visible indentation, reduced motion.');
Object.assign(context, { suggestionGhost: { hidden: true }, errorFix: { hidden: true }, active: 'test.js', hideSuggestions() {}, document: { execCommand(command, unused, text) { ta.value = ta.value.slice(0, ta.selectionStart) + text + ta.value.slice(ta.selectionEnd); ta.selectionStart += text.length; ta.selectionEnd = ta.selectionStart; } } });
ta.setSelectionRange = (s, e) => { ta.selectionStart = s; ta.selectionEnd = e; };
vm.runInContext(source.slice(source.indexOf('ta.onkeydown ='), source.indexOf('const lineH =')), context);
for (const [value, pos, expected, cursor] of [['hello', 5, 'hello\n', 6], ['  hello', 7, '  hello\n  ', 10], ['{}', 1, '{\n  \n}', 4], ['abXYZcd', 2, 'ab\ncd', 3]]) {
  ta.value = value; ta.setSelectionRange(pos, value === 'abXYZcd' ? 5 : pos);
  let prevented = false;
  ta.onkeydown({ key: 'Enter', preventDefault() { prevented = true; } });
  assert(prevented); assert.equal(ta.value, expected); assert.equal(ta.selectionStart, cursor);
}
console.log('Enter passed: plain newline, indentation, paired braces, selection replacement.');
