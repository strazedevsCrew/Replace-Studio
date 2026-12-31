const { app, BrowserWindow } = require('electron');
const assert = require('node:assert/strict');
app.setPath('userData', require('fs').mkdtempSync(require('path').join(require('os').tmpdir(), 'nodus666-')));
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false });
  await win.loadFile('index.html');
  const colors = await win.webContents.executeJavaScript(`(() => {
    const map = document.querySelector('#code-minimap');
    const color = () => getComputedStyle(document.querySelector('#minimap-viewport')).backgroundColor;
    const normal = color();
    map.classList.add('dragging');
    return [normal, color()];
  })()`);
  console.log(colors);
  assert.deepEqual(colors, ['rgba(128, 128, 128, 0.08)', 'rgba(128, 128, 128, 0.22)']);
  app.exit(0);
}).catch(error => { console.error(error); app.exit(1); });
