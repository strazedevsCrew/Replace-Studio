const {app,BrowserWindow}=require('electron');
const fs=require('fs');
const path=require('path');
const timer=setTimeout(()=>{console.error('timeout');app.exit(1)},15000);
app.whenReady().then(async()=>{
 const w=new BrowserWindow({show:false,width:1250,height:800,webPreferences:{sandbox:true}});
 const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
 await w.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(html));
 await w.webContents.executeJavaScript(`document.querySelector('#tabs').innerHTML='<div class="tab">check-composer-sketch.cjs</div><div class="tab">check-codex-motion.cjs</div><div class="tab on">check-word-highlights.cjs <button class="ib">×</button></div>';`);
 const result=await w.webContents.executeJavaScript(`({bar:getComputedStyle(document.querySelector('#editor-top')).backgroundColor,frame:getComputedStyle(document.querySelector('#activity-bar')).backgroundColor,curve:getComputedStyle(document.querySelector('.tab.on'),'::after').display})`);
 if(result.bar!==result.frame||result.curve!=='block')throw Error(JSON.stringify(result));
 await new Promise(resolve=>setTimeout(resolve,400));
 fs.writeFileSync(path.join(__dirname,'tab-frame-423.png'),(await w.webContents.capturePage()).toPNG());
 console.log(JSON.stringify(result));clearTimeout(timer);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
