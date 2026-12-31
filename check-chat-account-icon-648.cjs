const { app, BrowserWindow } = require('electron');
const fs = require('node:fs');
const path = require('node:path');

app.setPath('userData', path.join(__dirname, '.diagnostic-chat-account-648'));
setTimeout(() => app.exit(2), 15000);

app.whenReady().then(async () => {
  const window = new BrowserWindow({ show: false, width: 1100, height: 760 });
  const html = fs.readFileSync('index.html', 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  await window.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
  const result = await window.webContents.executeJavaScript(`(() => {
    const button = document.querySelector('#chat-account');
    if (button.dataset.i !== 'user-circle') throw Error('Wrong account icon selected');
    button.innerHTML = '<span class="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="9" r="2.75"/><path d="M6.8 18.1c.8-2.7 2.6-4.1 5.2-4.1s4.4 1.4 5.2 4.1"/></svg></span>';
    const svg = button.querySelector('svg');
    const box = button.getBoundingClientRect();
    if (!svg || svg.querySelectorAll('circle').length !== 2 || box.width !== 25 || box.height !== 25) throw Error('Account icon layout');
    return { icon: button.dataset.i, width: box.width, height: box.height };
  })()`);
  console.log('PASS:', JSON.stringify(result));
  app.quit();
}).catch(error => {
  console.error(error);
  app.exit(1);
});
