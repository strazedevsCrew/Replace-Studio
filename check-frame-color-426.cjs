const {app,BrowserWindow}=require('electron');
const fs=require('fs');
const timer=setTimeout(()=>app.exit(1),15000);
app.whenReady().then(async()=>{
 const w=new BrowserWindow({show:false,width:1250,height:800,webPreferences:{sandbox:true}});
 await w.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')));
 console.log(await w.webContents.executeJavaScript(`(()=>{const check=()=>{const editor=getComputedStyle(document.querySelector('#ed')).backgroundColor;for(const selector of ['body','main','#titlebar','#activity-bar'])if(getComputedStyle(document.querySelector(selector)).backgroundColor!==editor)throw Error(selector+' differs from editor');return editor};const initial=check();document.documentElement.style.setProperty('--code-bg','#284052');return {initial,themed:check()}})()`));
 fs.writeFileSync('side-frame-426.png',(await w.webContents.capturePage()).toPNG());
 clearTimeout(timer);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
