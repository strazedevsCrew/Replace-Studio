'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require.resolve('../renderer.js'), 'utf8');
const controls = source.slice(source.indexOf('let wheelDelta ='), source.indexOf('function drawEffortControls()'));
for (const max of [2, 3, 4]) {
  const EFFS = Array.from({length: max + 1}, (_, i) => ({ id: String(i), n: String(i) }));
  const set = { effort: '0' };
  let position, writes = 0, onWheel, timeStamp = 0;
  const classes = new Set();
  const slider = { max, get valueAsNumber() { return Number(this.value); }, setAttribute() {} };
  const rail = {
    style: { setProperty(_, value) { position = Number(value); } },
    classList: { add: s => classes.add(s), remove: s => classes.delete(s), contains: s => classes.has(s) },
    addEventListener(name, listener) { assert.equal(name, 'wheel'); onWheel = listener; }
  };
  vm.runInNewContext(controls, {
    slider, rail, EFFS, set, ticks: [],
    efforts: { dataset: {}, children: EFFS.map(() => ({ setAttribute() {} })) },
    selectedEffort: () => EFFS[set.effort], effortSetting: () => 'effort',
    saveSet() { writes++; }, drawPills() {}, drawEffortControls() {}
  });
  function drag(value) {
    slider.value = String(value);
    slider.oninput();
    assert.equal(position, value / max);
    assert.equal(set.effort, String(Math.round(value)));
    assert.ok(classes.has('dragging'));
  }
  function wheel(deltaY, options = {}) {
    let prevented = false;
    onWheel({ deltaX: 0, deltaY, deltaMode: 0, timeStamp: timeStamp += 10,
      preventDefault() { prevented = true; }, ...options });
    return prevented;
  }
  for (const value of [.1, .2, .3]) drag(value);
  assert.equal(wheel(-120), false);
  slider.onchange();
  assert.equal(position, 0);
  drag(max - .1);
  assert.equal(writes, 1);
  slider.onchange();
  assert.equal(position, 1);
  assert.equal(set.effort, String(max));
  assert.equal(writes, 1);

  drag(max - .5);
  drag(max);
  slider.onpointerup();
  assert.ok(wheel(-120));
  assert.equal(writes, 1);
  assert.equal(wheel(120, { ctrlKey: true }), false);
  wheel(25);
  timeStamp += 200;
  wheel(15);
  wheel(-15);
  wheel(25);
  assert.equal(position, 1);
  wheel(15);
  assert.equal(position, (max - 1) / max);
  wheel(0, { deltaX: 40 });
  assert.equal(position, 1);
  for (let i = 0; i <= max; i++) wheel(1, { deltaMode: 1 });
  assert.equal(position, 0);
  assert.equal(set.effort, '0');
  assert.equal(writes, 3 + max);
}
