const { app, BrowserWindow } = require('electron');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const timer = setTimeout(() => app.exit(1), 15000);
app.whenReady().then(async () => {
  const w = new BrowserWindow({ show: false, width: 1000, height: 950 });
  const html = fs.readFileSync('index.html', 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  await w.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
  await w.webContents.insertCSS(fs.readFileSync('preferences.css', 'utf8'));
  await w.webContents.executeJavaScript('const api={};function closeTitleMenu(){};' + fs.readFileSync('collaboration.js', 'utf8'));
  const run = code => w.webContents.executeJavaScript(code);
  await run("document.querySelector('#collaboration-dialog').showModal()");
  await new Promise(r => setTimeout(r, 700));
  const height = await run("document.querySelector('dialog').getBoundingClientRect().height");
  for (const expanded of [true, false, true]) {
    await run("document.querySelector('.collab-git>summary').click()");
    await new Promise(r => setTimeout(r, 450));
    const state = await run("(()=>{const d=document.querySelector('dialog');return {height:d.getBoundingClientRect().height,open:d.querySelector('.collab-git').open,overflow:d.scrollWidth>d.clientWidth}})()");
    assert.equal(state.open, expanded);
    assert.ok(Math.abs(state.height - height) < 1, JSON.stringify(state));
    assert.equal(state.overflow, false);
  }
  await run("document.querySelector('.collab-git>summary').click();document.querySelector('.collab-git>summary').click()");
  await new Promise(r => setTimeout(r, 450));
  assert.equal(await run("document.querySelector('.collab-git').open"), true);
  console.log('PASS: fixed card height, animated disclosure, rapid toggles, no horizontal overflow');
  clearTimeout(timer); app.quit();
}).catch(error => { console.error(error); app.exit(1); });
