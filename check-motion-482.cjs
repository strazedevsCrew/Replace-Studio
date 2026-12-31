const { app, BrowserWindow } = require('electron');
const fs = require('fs');
const timeout = setTimeout(() => app.exit(1), 20000);
app.whenReady().then(async () => {
  const w = new BrowserWindow({ show: true, width: 1000, height: 800 });
  const css = fs.readFileSync('preferences.css', 'utf8');
  await w.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(`<style>${css}</style><dialog id="collaboration-dialog"><h2>Gemeinsam arbeiten</h2><p>Projekt</p><pre id="collab-status"></pre></dialog>`));
  console.log(await w.webContents.executeJavaScript(`(async()=>{const d=document.querySelector('dialog');d.showModal();const a=d.getAnimations()[0];a.pause();const sizes=[];for(const t of [0,55,110,220]){a.currentTime=t;const r=d.getBoundingClientRect();sizes.push([r.width,r.height]);}if(sizes.some(s=>Math.abs(s[0]-sizes[0][0])>.1||Math.abs(s[1]-sizes[0][1])>.1))throw Error('Card changes size');return JSON.stringify(sizes)})()`));
  clearTimeout(timeout); app.quit();
}).catch(e => { console.error(e); app.exit(1); });
