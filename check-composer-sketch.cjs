const { app, BrowserWindow } = require('electron');
const fs = require('fs');
const assert = require('assert/strict');
const timer = setTimeout(() => { console.error('UI check timeout'); app.exit(1); }, 20000);
app.whenReady().then(async () => {
  const win = new BrowserWindow({ width: 430, height: 780, show: false, webPreferences: { contextIsolation: false } });
  const html = fs.readFileSync('index.html', 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  await win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
  const source = fs.readFileSync('renderer.js', 'utf8');
  const sketch = source.slice(source.indexOf("const sketchCanvas ="), source.indexOf('const MODELS ='));
  await win.webContents.executeJavaScript(`
    const $ = s => document.querySelector(s);
    const el = (tag, cls) => { const e = document.createElement(tag); e.className = cls; return e; };
    const attachImages = () => {};
    ${sketch}
    openSketch();
  `);
  const checks = await win.webContents.executeJavaScript(`(() => {
    openSketch();
    sketchHistory.push(sketchContext.getImageData(0, 0, 900, 1200)); sketchDirty = true;
    sketchLast = { x: 100, y: 100 }; sketchStroke({ x: 300, y: 300 });
    const drawn = sketchContext.getImageData(200, 200, 1, 1).data[0] > 200;
    closeSketch(); const confirmed = !$('#sketch-discard').hidden;
    $('#sketch-continue').click(); const continued = !$('#sketch-dialog').hidden && $('#sketch-discard').hidden;
    $('#sketch-undo').click(); const undone = sketchContext.getImageData(200, 200, 1, 1).data[0] === 33;
    document.querySelector('[data-sketch-tool="eraser"]').click();
    const eraser = sketchTool === 'eraser';
    const dark = getComputedStyle($('#sketch-canvas')).backgroundColor;
    return { drawn, confirmed, continued, undone, eraser, dark, palette: $('#sketch-palette').children.length,
      fits: $('.sketch-card').getBoundingClientRect().right <= innerWidth,
      rect: $('.sketch-card').getBoundingClientRect().toJSON(), display: getComputedStyle($('#sketch-dialog')).display };
  })()`);
  for (const key of ['drawn','confirmed','continued','undone','eraser','fits']) assert(checks[key], key);
  assert.equal(checks.palette, 11); assert.equal(checks.dark, 'rgb(33, 33, 33)');
  await win.webContents.executeJavaScript(`document.querySelectorAll('*').forEach(e => e.getAnimations().forEach(a => a.finish()))`);
  await new Promise(resolve => setTimeout(resolve, 300));
  await win.webContents.capturePage().then(image => fs.writeFileSync('sketch-preview.png', image.toPNG()));
  fs.writeFileSync('sketch-check-result.json', JSON.stringify(checks)); clearTimeout(timer); app.quit();
}).catch(error => { fs.writeFileSync('sketch-check-result.json', String(error.stack)); clearTimeout(timer); app.exit(1); });
