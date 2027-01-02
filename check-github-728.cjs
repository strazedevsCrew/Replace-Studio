const { app, BrowserWindow } = require('electron');
const fs = require('node:fs');
const path = require('node:path');
app.disableHardwareAcceleration();
app.setPath('userData', fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'github-728-')));
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false, width: 900, height: 700 });
  await win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent('<html><head><style>' + fs.readFileSync('github.css', 'utf8') + '</style></head><body><button id="origin">GitHub</button></body></html>'));
  await win.webContents.executeJavaScript(`
    let phase = 'disconnected';
    const api = {
      githubState: async () => ({ phase, message: phase, code: phase === 'pending' ? 'ABCD-1234' : '' }),
      githubLogin: async () => { phase = 'pending'; return api.githubState(); },
      githubCancel: async () => { phase = 'disconnected'; return api.githubState(); },
      githubSetupGit: async () => ({ phase: 'connected', message: 'Git eingerichtet' }),
      openExternal: async () => {}
    };
    const chatIcons = { image: () => document.createElement('img') };
    ${fs.readFileSync('github-ui.js', 'utf8')}
    document.querySelector('#origin').focus();
    window.openGitHubConnection();
  `);
  await new Promise(resolve => setTimeout(resolve, 100));
  console.log(await win.webContents.executeJavaScript(`(async () => {
    const d = document.querySelector('dialog'), b = a => d.querySelector('[data-action='+a+']');
    if (!d.open || getComputedStyle(d).borderTopWidth !== '0px') throw Error('Dialog or border');
    b('login').click(); await new Promise(r => setTimeout(r, 10));
    if (d.querySelector('#github-code').textContent !== 'ABCD-1234' || b('cancel').hidden) throw Error('Code missing');
    b('cancel').click(); await new Promise(r => setTimeout(r, 10));
    if (!d.querySelector('#github-device').hidden) throw Error('Stale code');
    phase = 'connected'; b('refresh').click(); await new Promise(r => setTimeout(r, 10));
    if (b('git').hidden || !b('login').hidden) throw Error('Connected controls');
    b('close').click(); await new Promise(r => setTimeout(r, 50));
    if (d.open || document.activeElement.id !== 'origin') throw Error('Focus restore');
    return 'GitHub dialog: device code, cancellation, connected state, border and focus passed';
  })()`));
  win.destroy(); app.quit();
}).catch(error => { console.error(error); app.exit(1); });
