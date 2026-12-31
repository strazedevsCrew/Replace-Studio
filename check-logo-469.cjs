const {app,BrowserWindow,nativeImage}=require('electron');
const fs=require('fs');const path=require('path');const {pathToFileURL}=require('url');
const timeout=setTimeout(()=>app.exit(2),20000);
app.whenReady().then(async()=>{
 const w=new BrowserWindow({show:false,width:1000,height:700});
 let html=fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
 html=html.replace('<head>','<head><base href="'+pathToFileURL(process.cwd()+path.sep).href+'">');
 w.webContents.on('console-message',(_e,_l,message)=>console.log(message));
 fs.writeFileSync('logo-check-469.html',html);await w.loadFile('logo-check-469.html');
 const result=await w.webContents.executeJavaScript(`(()=>{const e=document.querySelector('.title-logo'),r=e.getBoundingClientRect(),t=document.querySelector('#titlebar').getBoundingClientRect();if(!e.complete||!e.naturalWidth||r.width!==32||r.height!==32||r.top<t.top||r.bottom>t.bottom)throw Error('Logo load/size/overflow');return {width:r.width,height:r.height,source:e.getAttribute('src')}})()`);
 const icon=nativeImage.createFromPath(path.resolve('build/icon-windows.png'));if(icon.isEmpty())throw Error('Windows icon missing');
 if(icon.getSize().width!==1024)fs.writeFileSync('build/icon-windows.png',icon.resize({width:1024,height:1024,quality:'best'}).toPNG());
 fs.writeFileSync('logo-title-469.png',(await w.webContents.capturePage({x:0,y:0,width:500,height:70})).toPNG());
 console.log('PASS',JSON.stringify(result),'Windows icon',icon.getSize());clearTimeout(timeout);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
