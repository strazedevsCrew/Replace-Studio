const {app,BrowserWindow}=require('electron');
const fs=require('fs');
const timer=setTimeout(()=>app.exit(1),15000);
app.whenReady().then(async()=>{
  const w=new BrowserWindow({show:false,width:900,height:650});
  await w.loadFile('index.html');
  for(const width of [900,360]){
    w.setSize(width,650);
    await w.webContents.executeJavaScript(`document.querySelector('#upmodal').hidden=false;document.querySelector('#updismiss').focus();`);
    await new Promise(r=>setTimeout(r,650));
    console.log(await w.webContents.executeJavaScript(`(()=>{const c=document.querySelector('#upcard'),h=document.querySelector('#up-dismiss-hint'),r=h.getBoundingClientRect();if(c.scrollWidth>c.clientWidth||r.right>innerWidth||r.left<0||getComputedStyle(h).opacity!=='1')throw Error('Hint visibility or overflow');return 'Layout and focus hint OK: '+innerWidth})()`));
  }
  fs.writeFileSync('update-motion-493.png',(await w.webContents.capturePage()).toPNG());
  clearTimeout(timer);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
