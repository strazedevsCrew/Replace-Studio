const { app, BrowserWindow } = require('electron');
const fs = require('fs');
const timeout = setTimeout(() => app.exit(1), 15000);
app.whenReady().then(async () => {
  const window = new BrowserWindow({ show: false, width: 1250, height: 800, webPreferences: { sandbox: true } });
  await window.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(fs.readFileSync('index.html', 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')));
  console.log(await window.webContents.executeJavaScript(`(() => {
    const style = selector => getComputedStyle(document.querySelector(selector));
    const check = () => {
      const gray = style('#side').backgroundColor;
      for (const selector of ['#mid', '#ed', '#ln', '#empty', '#editor-top']) {
        if (style(selector).backgroundColor !== gray) throw Error(selector + ' background mismatch');
      }
      for (const state of ['', 'side-closed', 'codex-closed', 'side-closed codex-closed']) {
        document.querySelector('main').className = state;
        for (const corner of ['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomLeftRadius', 'borderBottomRightRadius']) {
          if (style('#mid')[corner] !== '10px') throw Error(state + ' ' + corner);
        }
      }
      return gray;
    };
    const initial = check();
    document.documentElement.style.setProperty('--side', '#303438');
    return { initial, themed: check() };
  })()`));
  clearTimeout(timeout);
  app.quit();
}).catch(error => { console.error(error); app.exit(1); });
