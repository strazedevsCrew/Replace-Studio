const {app,BrowserWindow}=require('electron');
const fs=require('fs');
const timer=setTimeout(()=>app.exit(2),15000);
app.whenReady().then(async()=>{
 const w=new BrowserWindow({show:false,width:760,height:540});
 await w.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')));
 for(const width of [760,360]) {
  w.setSize(width,540);
  for(const state of ['idle','downloading','ready']) {
   await w.webContents.executeJavaScript(`(()=>{const b=document.querySelector('#upopen');b.className='sm '+${JSON.stringify(state)}.replace('ready','update-ready');b.dataset.status=${JSON.stringify(state)};document.querySelector('#upopen-label').textContent=${JSON.stringify(state==='ready'?'Update bereit':state==='downloading'?'63 %':'Updates')};const label=document.querySelector('#upopen-label');if(label.scrollWidth>label.clientWidth)throw Error('Clipped label');if(b.getBoundingClientRect().right>document.querySelector('#window-minimize').getBoundingClientRect().left)throw Error('Overlapping controls');if(getComputedStyle(b).backgroundColor==='rgb(215, 233, 220)')throw Error('Old background');})()`);
  }
 }
 w.setSize(760,540);
 fs.writeFileSync('update-button-458.png',(await w.webContents.capturePage()).toPNG());
 console.log('PASS: three update states at 360/760px, labels and window controls');clearTimeout(timer);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
