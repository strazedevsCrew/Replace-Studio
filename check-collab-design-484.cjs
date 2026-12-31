const {app,BrowserWindow}=require('electron');
const fs=require('fs');
const timer=setTimeout(()=>app.exit(1),25000);
app.whenReady().then(async()=>{
 const w=new BrowserWindow({show:false,width:1000,height:900});
 let html=fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
 html=html.replace('</head>','<style>'+fs.readFileSync('preferences.css','utf8')+'</style></head>');
 await w.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(html));
 await w.webContents.executeJavaScript(`const root=null;const api={collaboration:async()=>({messages:[]})};function closeTitleMenu(){};function errMsg(e){return e.message};`+fs.readFileSync('collaboration.js','utf8')+`;document.querySelector('#collaboration-shortcut').click();`);
 for(const width of [1000,400]){
  w.setSize(width,900);
  await new Promise(r=>setTimeout(r,250));
  const result=await w.webContents.executeJavaScript(`(()=>{const d=document.querySelector('#collaboration-dialog');return {width:d.clientWidth,height:d.clientHeight,overflow:d.scrollWidth>d.clientWidth,border:getComputedStyle(d).borderWidth,hidden:document.querySelector('#collab-chat-form').hidden,actions:d.querySelectorAll('[data-action]').length,folded:!d.querySelector('details').open}})()`);
  if(result.overflow||result.border!=='0px'||!result.hidden||!result.folded||result.actions!==6||result.height>650)throw Error(JSON.stringify(result));
  if(width===1000)fs.writeFileSync('collaboration-design-484.png',(await w.webContents.capturePage()).toPNG());
 }
 await w.webContents.executeJavaScript(`document.querySelector('#collab-url').value='https://github.com/team/project';document.querySelector('#collab-join').click()`);
 await new Promise(r=>setTimeout(r,200));
 const joined=await w.webContents.executeJavaScript(`document.querySelector('#collaboration-dialog').classList.contains('collab-chat-active')&&!document.querySelector('#collab-chat-form').hidden`);
 if(!joined)throw Error('Chat did not open');
 console.log('PASS compact desktop/mobile layout, hidden composer, six Git actions, joined sidebar');
 clearTimeout(timer);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
