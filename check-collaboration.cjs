const {app,BrowserWindow}=require('electron');const fs=require('fs');
const timer=setTimeout(()=>app.exit(1),20000);
app.whenReady().then(async()=>{
 const w=new BrowserWindow({show:false,width:1000,height:850,webPreferences:{contextIsolation:true}});
 let html=fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
 await w.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(html));
 await w.webContents.executeJavaScript(`const root=null;const api={};function closeTitleMenu(){};function errMsg(e){return e.message};`+fs.readFileSync('collaboration.js','utf8')+`;document.querySelector('#collaboration-shortcut').click();`);
 const check=await w.webContents.executeJavaScript(`(()=>{const d=document.querySelector('#collaboration-dialog');return {open:d.open,border:getComputedStyle(d).borderWidth,overflow:d.getBoundingClientRect().right>innerWidth,buttons:d.querySelectorAll('[data-action]').length,text:d.textContent}})()`);
 if(!check.open||check.border!=='0px'||check.overflow||check.buttons!==6||check.text.includes('\uFFFD'))throw Error(JSON.stringify(check));
 fs.writeFileSync('collaboration-preview.png',(await w.webContents.capturePage()).toPNG());
 console.log('PASS: collaboration dialog open, actions present, borderless, fits viewport, UTF-8');clearTimeout(timer);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
