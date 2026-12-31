const {app,BrowserWindow}=require('electron');const fs=require('fs');const path=require('path');
const timer=setTimeout(()=>app.exit(2),25000);
app.whenReady().then(async()=>{
 const w=new BrowserWindow({show:false,width:900,height:800,webPreferences:{contextIsolation:true}});
 let html=fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
 html=html.replace('<link rel="stylesheet" href="updates.css">','<style>'+fs.readFileSync('updates.css','utf8')+'</style>');
 await w.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(html));
 const source=fs.readFileSync('renderer.js','utf8');let start=source.indexOf('let update = { status:');let end=source.indexOf('let receivedUpdateEvent',start);
 await w.webContents.executeJavaScript(`window.$=s=>document.querySelector(s);let prefs={autoUpdates:true};let busy=false,drainingQueue=false,sending=false,promptQueue=[];${source.slice(start,end)};window.drawTest=s=>{update=s;drawUpdate()};document.querySelectorAll('*').forEach(e=>e.style.animation='none');$('#upmodal').hidden=false;`);
 for(const width of [900,360]){
  w.setSize(width,800);
  let expected; for(const status of ['idle','checking','available','downloading','ready','current','error','disabled','installing']){
   await w.webContents.executeJavaScript(`drawTest(${JSON.stringify({status,version:'2.0.461',latest:['available','downloading','ready','installing'].includes(status)?'2.0.462':null,percent:63,transferred:63000000,total:100000000,bytesPerSecond:3000000,checkedAt:new Date().toISOString(),phase:'download'})});`);
   const size=await w.webContents.executeJavaScript(`(()=>{const c=$('#upcard'),r=c.getBoundingClientRect();if(getComputedStyle(c).backgroundColor!=='rgb(41, 41, 41)')throw Error('Card gray');if(getComputedStyle($('#upbtn')).backgroundColor!=='rgb(255, 255, 255)')throw Error('Button white');return [r.width,r.height]})()`);if(expected&&JSON.stringify(expected)!==JSON.stringify(size))throw Error('Card resized '+status+' '+size+' expected '+expected);expected=size;await w.webContents.executeJavaScript(`(()=>{const c=$('#upcard'),r=c.getBoundingClientRect();if(r.left<0||r.right>innerWidth+1||c.scrollWidth>c.clientWidth+1)throw Error('Overflow '+${JSON.stringify(status)});if(getComputedStyle($('#upauto')).display==='none')throw Error('Switch hidden');if(${JSON.stringify(status)}==='checking'&&($('#upbtn').hidden||!$('#upbtn').disabled||!$('#upbtn').textContent.includes('Suchvorgang')))throw Error('Checking button');if($('#upinstalled').textContent!=='2.0.461')throw Error('Installed version missing');if(getComputedStyle(c).borderTopWidth!=='0px')throw Error('Border');if(${JSON.stringify(status)}==='available'&&$('#upbtn').hidden)throw Error('Download hidden');})()`);
   if(width===900&&status==='checking'){await new Promise(r=>setTimeout(r,150));fs.writeFileSync('update-gray-468.png',(await w.webContents.capturePage()).toPNG());}
  }
 }
 console.log('PASS: real drawUpdate, nine states at 900/360px, no horizontal overflow, borderless and download action visible');clearTimeout(timer);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
