const { app, BrowserWindow } = require('electron');
const fs = require('node:fs');
const assert = require('node:assert/strict');
app.setPath('userData', fs.mkdtempSync(require('node:path').join(require('node:os').tmpdir(), 'update669-')));
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false });
  await win.loadFile('index.html');
  const source = fs.readFileSync('renderer.js', 'utf8');
  const draw = source.slice(source.indexOf('function drawUpdate()'), source.indexOf('let receivedUpdateEvent'));
  const result = await win.webContents.executeJavaScript(`(() => {
    const $ = id => document.querySelector(id), requestingUpdate = false;
    let update = {}, pending = false;
    const promptWorkPending = () => pending, drawUpdateNotice = () => {};
    ${draw}
    $('#upmodal').hidden = false;
    return ['error', 'available', 'available'].map((status, i) => {
      update.status = status;
      pending = i === 2;
      drawUpdate();
      const text = $('#uptext');
      return [text.hidden, !!text.textContent, text.offsetHeight > 0, $('#upbtn').disabled];
    });
  })()`);
  assert.deepEqual(result, [[false,true,true,false],[true,false,false,false],[false,true,true,true]]);
  win.destroy();
  app.quit();
}).catch(error => { console.error(error); app.exit(1); });
