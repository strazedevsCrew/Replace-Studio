const fs = require('node:fs');
const assert = require('node:assert/strict');
const source = fs.readFileSync('renderer.js', 'utf8');
const css = fs.readFileSync('index.html', 'utf8');
assert.match(css, /\.effort-rail\.dragging\{transition:none\}/);
assert.match(css, /no-repeat,#a5a8ad/);
assert.match(source, /el\('button', 'effort-option', effort.n\)/);
const preview = source.slice(source.indexOf('function previewEffort('), source.indexOf('slider.onpointercancel'));
for (const max of [2, 4]) {
  let position, selected = 0;
  const EFFS = Array.from({length:max+1}, (_, id) => ({id:String(id), n:String(id)}));
  const slider = {max, setAttribute() {}};
  const rail = {style:{setProperty(_, v){position = Number(v)}}, classList:{add(){}}};
  const efforts = {dataset:{}, children:EFFS.map((_, i) => ({
    setAttribute(){}, click(){selected = i}
  }))};
  new Function('slider','rail','efforts','ticks','EFFS','selectedEffort','drawEffortControls',preview)(
    slider,rail,efforts,[],EFFS,()=>EFFS[selected],()=>{position=selected/max});
  for (const value of [.1,.2,.3,max-.1]) {
    slider.valueAsNumber = value;
    slider.oninput();
    assert.equal(position,value/max);
    assert.equal(selected,0);
    if (value === .3) {
      slider.onchange();
      assert.equal(position,0);
    }
  }
  slider.onchange();
  assert.equal(selected,max);
}
