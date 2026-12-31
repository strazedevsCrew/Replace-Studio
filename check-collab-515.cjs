const { app, BrowserWindow } = require('electron');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const timer = setTimeout(() => app.exit(1), 15000);
app.whenReady().then(async () => {
  const w = new BrowserWindow({ show: false, webPreferences: { backgroundThrottling: false }, width: 1000, height: 950 });
  w.webContents.on('console-message', (_, level, message) => console.error(message));
  const html = fs.readFileSync('index.html', 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  await w.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
  await w.webContents.insertCSS(fs.readFileSync('preferences.css', 'utf8'));
  await w.webContents.executeJavaScript('const api={};function closeTitleMenu(){};' + 'try {' + fs.readFileSync('collaboration.js', 'utf8') + '} catch(e) { console.error(e.stack); throw e; }');
  const run = code => w.webContents.executeJavaScript(code);
  await run("document.querySelector('#collaboration-dialog').showModal();document.body.classList.add('pref-reduceMotion')");
  await new Promise(r => setTimeout(r, 700));
  const height = await run("document.querySelector('#collaboration-dialog').getBoundingClientRect().height");
  for (const expanded of [true, false, true]) {
    await run("document.querySelector('.collab-git>summary').click()");
    await new Promise(r => setTimeout(r, 450));
    const state = await run("(()=>{const d=document.querySelector('#collaboration-dialog');return {height:d.getBoundingClientRect().height,open:d.querySelector('.collab-git').open,overflow:d.scrollWidth>d.clientWidth}})()");
    assert.equal(state.open, expanded);
    assert.ok(Math.abs(state.height - height) < 1, JSON.stringify(state));
    if(state.overflow) console.log(await run("JSON.stringify([...document.querySelectorAll('#collaboration-dialog *')].filter(e=>e.getBoundingClientRect().right>document.querySelector('#collaboration-dialog').getBoundingClientRect().right).map(e=>[e.tagName,e.className,e.id,e.getBoundingClientRect().width]))"));
  }
  await run("document.querySelector('.collab-git>summary').click();document.querySelector('.collab-git>summary').click()");
  await new Promise(r => setTimeout(r, 450));
  assert.equal(await run("document.querySelector('.collab-git').open"), true);
  console.log('PASS: reduced-motion disclosure, fixed height and card structure');
  assert.equal(await run("document.querySelectorAll('.collab-file-card').length"), 3);
  await w.webContents.capturePage().then(image => fs.writeFileSync('collaboration-design-515.png', image.toPNG()));
  clearTimeout(timer); app.quit();
}).catch(error => { console.error(error); app.exit(1); });
