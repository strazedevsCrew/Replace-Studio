const {app,BrowserWindow}=require('electron');
const fs=require('fs');
app.setPath('userData',fs.mkdtempSync(require('path').join(require('os').tmpdir(),'motion686-')));
app.whenReady().then(async()=>{
 const w=new BrowserWindow({show:false});
 await w.loadURL('data:text/html,'+encodeURIComponent('<style>'+fs.readFileSync('updates.css','utf8')+'</style><div id="upmodal"><div id="upcard"><h2 id="uptitle"><img><span>Kein neues Update</span></h2></div></div>'));
 const d=w.webContents.debugger;
 d.attach();
 for(const value of ['no-preference','reduce']){
   await d.sendCommand('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value}]});
   const names=await w.webContents.executeJavaScript('[...document.querySelectorAll("#uptitle>*")].map(x=>getComputedStyle(x).animationName)');
   require('assert').deepStrictEqual(names,value==='reduce'?['none','none']:['update-symbol-in','update-title-in']);
 }
 app.quit();
});
