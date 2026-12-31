const { app, BrowserWindow } = require('electron');
const assert = require('node:assert/strict');
app.setPath('userData', require('fs').mkdtempSync(require('path').join(require('os').tmpdir(), 'nodus665-')));
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false });
  await win.loadFile('index.html');
  const sizes = await win.webContents.executeJavaScript(`(() => {
    const row = document.createElement('div');
    row.innerHTML = '<div class="activity"><button class="activity-toggle"><span class="activity-label">Arbeitet · 16 Sek.</span></button></div>';
    document.body.append(row);
    return ['running','finished'].map(state => {
      row.className = 'm a ' + state;
      return getComputedStyle(row.querySelector('.activity-label')).fontSize;
    });
  })()`);
  console.log(sizes);
  assert.deepEqual(sizes, ['15px', '12px']);
  app.quit();
}).catch(error => { console.error(error); app.exit(1); });
