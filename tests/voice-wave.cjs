const fs = require('node:fs');
const assert = require('node:assert/strict');
const source = fs.readFileSync('renderer.js', 'utf8');
const bars = Array.from({length:42}, () => ({style:{}}));
const wave = {get firstElementChild(){return bars[0]}, append(bar){assert.equal(bars.shift(),bar);bars.push(bar)}};
const level = new Function('wave', source.slice(source.indexOf('function showLevel'), source.indexOf('function updateVoiceTitle')) + 'return showLevel')(wave);
const state = {};
for (const rms of [0,.02,.1]) {level(state,rms);level(state,rms)}
const heights = bars.slice(-3).map(b => parseFloat(b.style.height));
assert(heights[0] === 2 && heights[1] > 2 && heights[2] > heights[1]);
for(let i=0;i<84;i++) level(state,0);
assert(bars.every(b => b.style.height === '2px'));
assert(!fs.readFileSync('index.html','utf8').includes('voice-preview'));
console.log('Waveform OK', heights);
