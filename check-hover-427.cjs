const {app, BrowserWindow} = require('electron');
const fs = require('fs');
const assert = require('assert/strict');
const timeout = setTimeout(() => app.exit(1), 20000);
app.whenReady().then(async () => {
  const win = new BrowserWindow({show:false,width:1250,height:800,webPreferences:{sandbox:true}});
  await win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')));
  await win.webContents.executeJavaScript(`document.querySelector('#tabs').innerHTML='<div class="tab">check-pane-resize.cjs<button class="ib">×</button></div><div class="tab on">check-codex-motion.cjs<button class="ib">×</button></div>';document.querySelector('#tree').innerHTML='<div class="row">▸ .idea</div><div class="row">▸ .tools</div>'`);
  const result = await win.webContents.executeJavaScript(`(()=>{const css=s=>getComputedStyle(document.querySelector(s));const h=document.querySelector('#chat-resizer').getBoundingClientRect();return {side:css('#pf').overflow,sideRadius:css('#pf').borderTopLeftRadius,chat:css('#ai').overflow,handle:document.elementFromPoint(h.x+1,h.y+h.height/2)?.id}})()`);
  assert.equal(result.side,'hidden'); assert.equal(result.sideRadius,'10px'); assert.equal(result.chat,'visible'); assert.equal(result.handle,'chat-resizer');
  const point = await win.webContents.executeJavaScript(`(()=>{const r=document.querySelector('.tab').getBoundingClientRect();return {x:Math.round(r.x+20),y:Math.round(r.y+10)}})()`);
  win.webContents.sendInputEvent({type:'mouseMove',...point});
  await new Promise(resolve=>setTimeout(resolve,250));
  assert.equal(await win.webContents.executeJavaScript(`getComputedStyle(document.querySelector('.tab')).backgroundColor`),'rgb(53, 53, 53)');
  fs.writeFileSync('hover-427.png',(await win.webContents.capturePage()).toPNG());
  console.log('Hover contrast, rounded sidebar clipping and Codex resize hit target passed');
  clearTimeout(timeout);app.quit();
}).catch(error=>{console.error(error);app.exit(1)});
