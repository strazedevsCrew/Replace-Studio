const { app, BrowserWindow } = require('electron');
app.setPath('userData', require('fs').mkdtempSync(require('path').join(app.getPath('temp'), 'model710-')));
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false, webPreferences: { preload: require('path').join(__dirname, 'preload.js') } });
  win.webContents.on('console-message', (_, level, message) => console.log(message));
  await win.loadFile('index.html');
  const ok = await win.webContents.executeJavaScript(`(() => {
    document.querySelector('#pe').click();
    const heading = document.querySelector('.effort-heading');
    heading.click();
    const list = document.querySelector('.effort-model-list');
    return !heading.title && !list.querySelector('.mt') && list.getAttribute('aria-label') === 'Modell auswählen'
      && heading.getAttribute('aria-expanded') === 'true' && list.firstElementChild.matches('button');
  })()`);
  require('assert')(ok);
  app.quit();
}).catch(error => { console.error(error); app.exit(1); });
