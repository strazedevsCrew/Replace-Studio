const {app,BrowserWindow}=require('electron');
const fs=require('fs');
const timer=setTimeout(()=>app.exit(1),25000);
app.whenReady().then(async()=>{
 const w=new BrowserWindow({show:false,width:1000,height:900,webPreferences:{contextIsolation:true}});
 let html=fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
 html=html.replace('</head>','<style>'+fs.readFileSync('preferences.css','utf8')+'</style></head>');
 await w.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(html));
 await w.webContents.executeJavaScript(`const root=null;const api={};function closeTitleMenu(){};function errMsg(e){return e.message};`+fs.readFileSync('collaboration.js','utf8')+`;document.querySelector('#collaboration-shortcut').click();`);
 for(const width of [1000,400]){
  w.setSize(width,900);
  const check=await w.webContents.executeJavaScript(`(()=>{const d=document.querySelector('#collaboration-dialog'),s=getComputedStyle(d);return {open:d.open,border:s.borderWidth,overflow:d.scrollWidth>d.clientWidth||d.getBoundingClientRect().right>innerWidth,buttons:d.querySelectorAll('[data-action]').length,bg:s.backgroundColor,inputRadius:getComputedStyle(d.querySelector('input')).borderRadius,icon:!!document.querySelector('#collaboration-shortcut svg'),last:document.querySelector('#activity-bar').lastElementChild.id,text:d.textContent}})()`);
  if(!check.open||check.border!=='0px'||check.overflow||check.buttons!==6||!check.icon||check.last!=='account-avatar'||check.inputRadius!=='9px'||check.text.includes('\uFFFD'))throw Error(JSON.stringify(check));
  if(width===1000) fs.writeFileSync('collaboration-design-478.png',(await w.webContents.capturePage()).toPNG());
 }
 console.log('PASS: styled dialog, six actions, SVG shortcut, account at bottom, narrow viewport, UTF-8');
 clearTimeout(timer);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
