const {app,BrowserWindow}=require('electron');
const fs=require('fs');
const timer=setTimeout(()=>app.exit(1),15000);
app.whenReady().then(async()=>{
 const w=new BrowserWindow({show:false,width:1250,height:800,webPreferences:{sandbox:true}});
 await w.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')));
 await w.webContents.executeJavaScript(`document.querySelector('#tabs').innerHTML='<div class="tab">check-composer-sketch.cjs</div><div class="tab on">check-codex-motion.cjs</div>'`);
 const result=await w.webContents.executeJavaScript(`(()=>{const s=getComputedStyle(document.querySelector('#side')),a=getComputedStyle(document.querySelector('#ai')),m=getComputedStyle(document.querySelector('#mid')),t=getComputedStyle(document.querySelector('.tab.on'));if(s.marginRight!=='7px'||a.marginLeft!=='7px'||m.borderTopLeftRadius!=='10px'||t.height!=='26px')throw Error('Unexpected frame geometry');return {side:s.marginRight,codex:a.marginLeft,radius:m.borderTopLeftRadius,tab:t.height}})()`);
 fs.writeFileSync('side-frame-425.png',(await w.webContents.capturePage()).toPNG());
 console.log(result);clearTimeout(timer);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
