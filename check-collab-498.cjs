const {app,BrowserWindow}=require('electron');
const fs=require('fs');
const timeout=setTimeout(()=>app.exit(1),20000);
app.whenReady().then(async()=>{
 const w=new BrowserWindow({show:false,width:1000,height:1000,webPreferences:{backgroundThrottling:false}});
 let html=fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
 html=html.replace('</head>','<style>'+fs.readFileSync('preferences.css','utf8')+'</style></head>');
 await w.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(html));
 await w.webContents.executeJavaScript(`const root=null;const api={collaboration:async()=>({messages:[]})};function closeTitleMenu(){};function errMsg(e){return e.message};`+fs.readFileSync('collaboration.js','utf8'));
 const run=code=>w.webContents.executeJavaScript(code);
 await run(`document.querySelector('#collaboration-shortcut').click()`);
 await new Promise(r=>setTimeout(r,500));
 const gradient=await run(`getComputedStyle(document.querySelector('dialog#collaboration-dialog'),'::after').backgroundSize`);
 if(gradient!=='auto')throw Error('Gradient cropped: '+gradient);
 fs.writeFileSync('collaboration-design-498.png',(await w.webContents.capturePage()).toPNG());
 for(const mode of ['button','escape','reduced']){
  if(mode!=='button')await run(`document.querySelector('#collaboration-shortcut').click()`);
  await new Promise(r=>setTimeout(r,350));
  const initial=await run(`(()=>{const d=document.querySelector('#collaboration-dialog');${mode==='reduced'?"document.body.classList.add('pref-reduceMotion');":''}${mode==='escape'?"d.dispatchEvent(new Event('cancel',{cancelable:true}));":"d.querySelector('.collab-close').click();"}return {open:d.open,closing:d.classList.contains('is-closing')}})()`);
  if(mode==='reduced'?initial.open:!initial.open||!initial.closing)throw Error(mode+JSON.stringify(initial));
  await new Promise(r=>setTimeout(r,350));
  if(await run(`document.querySelector('#collaboration-dialog').open`))throw Error(mode+' did not close');
 }
 console.log('PASS gradient, animated button/Escape close, reopening, reduced motion');
 clearTimeout(timeout);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
