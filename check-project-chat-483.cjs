const { app, BrowserWindow } = require('electron');
const fs = require('fs');
const timer = setTimeout(() => app.exit(1), 25000);
app.whenReady().then(async () => {
  const w = new BrowserWindow({ show: false, width: 1100, height: 900 });
  let html = fs.readFileSync('index.html', 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  html = html.replace('</head>', '<style>' + fs.readFileSync('preferences.css', 'utf8') + '</style></head>');
  await w.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
  await w.webContents.executeJavaScript(`const root=null;const api={collaboration:async()=>({messages:[{author:'Test',date:'2026-10-31T12:00:00Z',text:'<img src=x onerror=alert(1)>'}]})};function closeTitleMenu(){};function errMsg(e){return e.message};` + fs.readFileSync('collaboration.js', 'utf8') + `;document.querySelector('#collaboration-shortcut').click();document.querySelector('#collab-url').value='https://github.com/team/project';document.querySelector('#collab-token').value='test';document.querySelector('#collab-join').click();`);
  for (const width of [1100, 400]) {
    w.setSize(width, 900);
    const state = await w.webContents.executeJavaScript(`new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>{const d=document.querySelector('#collaboration-dialog'),f=document.querySelector('#collab-chat-form'),m=document.querySelector('#collab-chat-messages');resolve({open:d.open,modeless:!d.matches(':modal'),overflow:d.scrollWidth>d.clientWidth+1,border:getComputedStyle(d).borderWidth,form:getComputedStyle(f).position,safe:!m.querySelector('img'),message:m.textContent.includes('<img'),enabled:!document.querySelector('#collab-chat-send').disabled});})))`);
    if (!state.open || !state.modeless || state.overflow || state.border !== '0px' || state.form !== 'static' || !state.safe || !state.message || !state.enabled) throw Error(JSON.stringify(state));
    if (width === 1100) fs.writeFileSync('project-chat-483.png', (await w.webContents.capturePage()).toPNG());
  }
  console.log('PASS: desktop/mobile layout, modeless editor access, escaped messages and send readiness');
  clearTimeout(timer); app.quit();
}).catch(error => { console.error(error); app.exit(1); });
