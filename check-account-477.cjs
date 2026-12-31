const { app, BrowserWindow } = require('electron');
const fs = require('fs');
setTimeout(() => app.exit(2), 15000);
app.whenReady().then(async () => {
  const w = new BrowserWindow({ show: false, width: 1200, height: 800 });
  await w.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(fs.readFileSync('index.html', 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')));
  console.log(await w.webContents.executeJavaScript(`(() => {
    const b = document.querySelector('#account-avatar');
    b.innerHTML = '<img class="account-chatgpt-logo">';
    const s = getComputedStyle(b.firstChild), r = b.getBoundingClientRect(), n = b.parentElement.getBoundingClientRect();
    if (s.width !== '34px' || s.padding !== '0px' || s.backgroundColor !== 'rgba(0, 0, 0, 0)' || n.bottom-r.bottom > 20) throw Error('Account layout');
    return JSON.stringify({width:s.width,bottomGap:n.bottom-r.bottom,background:s.backgroundColor});
  })()`));
  app.quit();
}).catch(e => { console.error(e); app.exit(1); });
