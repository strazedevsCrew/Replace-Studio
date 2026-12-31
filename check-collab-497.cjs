const {app,BrowserWindow}=require('electron');
const fs=require('fs');
const timer=setTimeout(()=>app.exit(1),25000);
app.whenReady().then(async()=>{
 const w=new BrowserWindow({show:false,width:1000,height:1000,webPreferences:{backgroundThrottling:false}});
 let html=fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
 html=html.replace('</head>','<style>'+fs.readFileSync('preferences.css','utf8')+'</style></head>');
 await w.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(html));
 await w.webContents.executeJavaScript(`const root=null;const api={collaboration:async()=>({messages:[]})};function closeTitleMenu(){};function errMsg(e){return e.message};`+fs.readFileSync('collaboration.js','utf8')+`;document.querySelector('#collaboration-shortcut').click();`);
 for(const width of [1000,400]){
  w.setSize(width,1000);
  await new Promise(r=>setTimeout(r,800));
  const result=await w.webContents.executeJavaScript(`(()=>{const d=document.querySelector('#collaboration-dialog');return {overflow:d.scrollWidth>d.clientWidth,border:getComputedStyle(d).borderWidth,hidden:document.querySelector('#collab-chat-form').hidden,steps:d.querySelectorAll('.collab-step').length,actions:d.querySelectorAll('[data-action]').length}})()`);
  if(result.overflow||result.border!=='0px'||!result.hidden||result.steps!==2||result.actions!==6)throw Error(JSON.stringify(result));
  if(width===1000){await w.webContents.insertCSS('#collaboration-dialog,#collaboration-dialog *{animation:none!important}');await new Promise(r=>setTimeout(r,200));fs.writeFileSync('collaboration-design-497.png',(await w.webContents.capturePage()).toPNG());}
 }
 await w.webContents.executeJavaScript(`document.querySelector('#collab-url').value='https://github.com/team/project';document.querySelector('#collab-join').click()`);
 await new Promise(r=>setTimeout(r,150));
 if(!await w.webContents.executeJavaScript(`document.querySelector('#collaboration-dialog').classList.contains('collab-chat-active')&&!document.querySelector('#collab-join').classList.contains('is-loading')`))throw Error('Join failed');
 console.log('PASS desktop/mobile overflow, borderless dialog, steps, Git actions, join and loading reset');
 clearTimeout(timer);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
