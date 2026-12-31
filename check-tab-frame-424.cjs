const {app,BrowserWindow}=require('electron');
const fs=require('fs');
const timer=setTimeout(()=>app.exit(1),15000);
app.whenReady().then(async()=>{
 const w=new BrowserWindow({show:false,width:1250,height:800,webPreferences:{sandbox:true}});
 const html=fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
 await w.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(html));
 await w.webContents.executeJavaScript(`document.querySelector('#tabs').innerHTML='<div class="tab">check-composer-sketch.cjs</div><div class="tab">check-codex-motion.cjs</div><div class="tab on">check-word-highlights.cjs</div>'`);
 const result=await w.webContents.executeJavaScript(`(()=>{const t=document.querySelector('.tab.on'),s=getComputedStyle(t),b=getComputedStyle(t,'::before'),a=getComputedStyle(t,'::after');return {tab:s.boxShadow,bar:getComputedStyle(document.querySelector('#editor-top')).boxShadow,border:b.borderRightWidth,after:a.borderLeftWidth,curve:b.boxShadow,radius:s.borderTopLeftRadius}})()`);
 if(result.tab!=='none'||result.bar!=='none'||result.border!=='0px'||result.after!=='0px'||result.radius!=='8px')throw Error(JSON.stringify(result));
 await new Promise(resolve=>setTimeout(resolve,400));
 fs.writeFileSync('tab-frame-424.png',(await w.webContents.capturePage()).toPNG());
 console.log(result);clearTimeout(timer);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});

