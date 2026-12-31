const {app,BrowserWindow}=require('electron');
const fs=require('fs');
const timer=setTimeout(()=>app.exit(2),20000);
app.whenReady().then(async()=>{
 const w=new BrowserWindow({show:false,width:1100,height:800});
 const html=fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace('<link rel="stylesheet" href="updates.css">','<style>'+fs.readFileSync('updates.css','utf8')+'</style>');
 await w.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(html));
 for(const state of ['','update-loading','update-available','update-ready']){
  await w.webContents.executeJavaScript(`(()=>{const b=document.getElementById('upopen');b.className=${JSON.stringify(state)};const s=getComputedStyle(b);if(s.backgroundColor!=='rgb(255, 255, 255)'||s.color!=='rgb(32, 32, 32)')throw Error('Unexpected button colors: '+s.backgroundColor+' '+s.color)})()`);
 }
 console.log('PASS: white titlebar update button across states');clearTimeout(timer);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
