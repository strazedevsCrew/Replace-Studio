const { app, BrowserWindow } = require('electron');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const timeout = setTimeout(() => { console.error('Roblox UI timeout'); app.exit(1); }, 20000);
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false, width: 1000, height: 760, webPreferences: { contextIsolation: false } });
  const html = fs.readFileSync('index.html', 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  await win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
  const source = fs.readFileSync('renderer.js', 'utf8');
  const code = source.slice(source.indexOf('const robloxButton ='), source.indexOf("$('#plbl').onclick = pickDir;"));
  const results = await win.webContents.executeJavaScript(`(async () => {
    const $ = s => document.querySelector(s);
    const el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; e.textContent = text; return e; };
    let busy = false, pickingDir = false, result = null, calls = 0, loaded = '', opened = '', draft = '', message = '', failure = false;
    const api = { robloxCreate: async () => { calls++; if (failure) throw Error('Testfehler'); return result; } };
    const loadRoot = async r => { loaded = r; }, openFile = async p => { opened = p; };
    const appendToDraft = t => { draft = t; }, say = t => { message = t; }, errMsg = e => e.message;
    ${code}
    const visible = robloxButton.getBoundingClientRect().height > 0;
    await robloxButton.onclick(); const cancel = !loaded && !robloxButton.disabled && !pickingDir;
    busy = true; await robloxButton.onclick(); const blocked = calls === 1; busy = false;
    failure = true; await robloxButton.onclick(); const error = message === 'Testfehler' && !robloxButton.disabled; failure = false;
    result = 'C:/Roblox-Spiel'; await robloxButton.onclick();
    return { visible, cancel, blocked, error, success: loaded === result && opened === 'README.md' && draft.includes('Roblox') && !pickingDir && !robloxButton.disabled };
  })()`);
  for (const [name, passed] of Object.entries(results)) assert(passed, name);
  console.log(JSON.stringify(results));
  clearTimeout(timeout); app.quit();
}).catch(error => { console.error(error); clearTimeout(timeout); app.exit(1); });
