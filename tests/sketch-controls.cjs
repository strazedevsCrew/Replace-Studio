const fs = require('fs');
const assert = require('assert/strict');
const { app, BrowserWindow } = require('electron');
const timer = setTimeout(() => app.exit(1), 15000);
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false, width: 700, height: 850, webPreferences: { contextIsolation: false } });
  const html = fs.readFileSync('index.html', 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  await win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
  const source = fs.readFileSync('renderer.js', 'utf8');
  const sketch = source.slice(source.indexOf('const sketchCanvas ='), source.indexOf('const MODELS ='));
  await win.webContents.executeJavaScript(`
    const $ = s => document.querySelector(s);
    const el = (tag, cls) => Object.assign(document.createElement(tag), {className: cls});
    const attachImages = () => {};
    ${sketch}
    openSketch();
    document.querySelectorAll('*').forEach(e => e.getAnimations().forEach(a => a.finish()));
  `);
  const result = await win.webContents.executeJavaScript(`(() => {
    const c = $('#sketch-canvas');
    const box = c.getBoundingClientRect();
    const move = () => c.dispatchEvent(new PointerEvent('pointermove', {clientX: box.left + 100, clientY: box.top + 100, pointerId: 1}));
    move();
    const pen = getComputedStyle(sketchCursor).display === 'block';
    $('[data-sketch-tool="marker"]').click();
    const staleHidden = getComputedStyle(sketchCursor).display === 'none';
    shapeMenu.querySelector('button').click(); move();
    const shape = getComputedStyle(c).cursor;
    $('[data-sketch-tool="eraser"]').click(); move();
    const eraser = getComputedStyle(sketchCursor).display === 'block';
    c.dispatchEvent(new PointerEvent('pointerleave'));
    const leave = getComputedStyle(sketchCursor).display === 'none';
    const track = getComputedStyle($('#sketch-size'), '::-webkit-slider-runnable-track');
    return {pen, staleHidden, shape, eraser, leave, clip: track.clipPath, trackWidth: track.width};
  })()`);
  for (const key of ['pen', 'staleHidden', 'eraser', 'leave']) assert(result[key], key);
  assert.equal(result.shape, 'crosshair');
  assert.equal(result.clip, 'none');
  assert.equal(result.trackWidth, '20px');
  await win.webContents.capturePage().then(img => fs.writeFileSync('sketch-controls-preview.png', img.toPNG()));
  console.log(JSON.stringify(result)); clearTimeout(timer); app.quit();
}).catch(e => { console.error(e); clearTimeout(timer); app.exit(1); });
