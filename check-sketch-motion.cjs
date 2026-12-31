const fs = require('fs'), path = require('path'), assert = require('assert/strict'), { spawnSync } = require('child_process');
const source = fs.readFileSync('renderer.js', 'utf8');
const sketch = source.slice(source.indexOf('const sketchCanvas ='), source.indexOf('const MODELS ='));
const html = fs.readFileSync('index.html', 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
const fixture = path.resolve('.sketch-motion-check.html');
fs.writeFileSync(fixture, html + `<script>
const $ = s => document.querySelector(s);
const el = (tag, cls) => Object.assign(document.createElement(tag), { className: cls });
const attachImages = () => {};
${sketch}
(async () => {
const results = [], wait = () => new Promise(r => setTimeout(r, 450));
openSketch(); results.push(!$('#sketch-dialog').hidden, $('#sketch-dialog').getAnimations().length > 0);
await wait(); sketchDirty = true; closeSketch();
results.push(!$('#sketch-discard').hidden, document.activeElement === $('#sketch-continue'));
await wait(); $('#sketch-continue').click(); results.push(!$('#sketch-discard').hidden, $('#sketch-discard').inert);
await wait(); results.push($('#sketch-discard').hidden, !$('#sketch-dialog').hidden);
closeSketch(); await wait(); $('#sketch-discard-confirm').click();
results.push(!$('#sketch-dialog').hidden, $('#sketch-dialog').inert, document.activeElement === $('#composer-add'));
await wait(); results.push($('#sketch-dialog').hidden);
openSketch(); results.push($('#sketch-discard').hidden); closeSketch(true); openSketch();
await wait(); results.push(!$('#sketch-dialog').hidden, !$('#sketch-dialog').inert, $('#sketch-dialog').getAnimations().length === 0);
window.matchMedia = () => ({ matches: true }); closeSketch(true); results.push($('#sketch-dialog').hidden); openSketch();
results.push(!$('#sketch-dialog').hidden, $('#sketch-dialog').getAnimations().length === 0);
document.body.innerHTML = '<pre id="results">' + JSON.stringify(results) + '</pre>';
})().catch(e => document.body.innerHTML = '<pre id="error">' + e.stack + '</pre>');
</script>`);
try {
const run = spawnSync('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless', '--no-sandbox', '--disable-gpu', '--no-first-run', '--user-data-dir=' + path.resolve('.sketch-motion-check-profile'), '--virtual-time-budget=7000', '--dump-dom', 'file:///' + fixture.replace(/\\/g, '/')], { encoding: 'utf8', timeout: 25000, maxBuffer: 2e6 });
if (run.error) throw run.error;
const match = run.stdout.match(/<pre id="results">([\s\S]*?)<\/pre>/); assert(match, run.stdout.slice(-2000) + run.stderr);
const results = JSON.parse(match[1]); assert.equal(results.length, 19); assert(results.every(Boolean), JSON.stringify(results));
console.log('19 sketch motion, dismissal, focus, reversal and reduced-motion checks passed');
} finally { fs.unlinkSync(fixture); }
