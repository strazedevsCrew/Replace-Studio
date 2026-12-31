const fs = require('fs'), vm = require('vm'), assert = require('assert/strict');
const source = fs.readFileSync('renderer.js', 'utf8'), elements = new Map();
function element(id) {
  if (!elements.has(id)) elements.set(id, { hidden: false, style: {}, dataset: {}, classList: { toggle() {}, remove() {} }, querySelector(tag) { return element(id + ' ' + tag); } });
  return elements.get(id);
}
const context = { $: element, update: {}, requestingUpdate: false, promptWorkPending: () => false };
vm.createContext(context);
vm.runInContext(source.slice(source.indexOf('function drawUpdate()'), source.indexOf('let receivedUpdateEvent')), context);
for (const status of ['disabled','idle','checking','current','available','downloading','ready','installing','error']) {
  context.update = { status, version: '2.0.438', latest: '2.0.439', percent: 63 };
  context.drawUpdate();
  assert.ok(element('#uptitle').textContent);
  assert.ok(element('#uptext').textContent);
  assert.equal(element('#up-progress').hidden, !['checking','available','downloading','installing'].includes(status));
  assert.equal(element('#upclose').disabled, status === 'installing');
}
context.update.status = 'ready'; context.promptWorkPending = () => true; context.drawUpdate();
assert.equal(element('#upbtn').disabled, true);
for (const file of ['renderer.js','index.html','release-notes.json']) assert.ok(!fs.readFileSync(file,'utf8').includes('\uFFFD'));
console.log('Update state and UTF-8 checks passed.');
