const {app,BrowserWindow}=require('electron'),path=require('path');
app.setPath('userData',require('fs').mkdtempSync(path.join(app.getPath('temp'),'menu713-')));
app.whenReady().then(async()=>{
 const w=new BrowserWindow({show:false,webPreferences:{backgroundThrottling:false,offscreen:true,preload:path.resolve('preload.js')}});
 w.webContents.on('paint',()=>{});
 await w.loadFile('index.html');
 console.log(await w.webContents.executeJavaScript(`(async()=>{
 const wait=t=>new Promise(r=>setTimeout(r,t));
 await wait(500);document.querySelector('#pe').click();await wait(300);
 const p=document.querySelector('.providers');
 for(const i of [1,2,0,2]){
 p.children[i].click();await wait(40);
 if(!p.getAnimations({subtree:true}).length)throw Error('missing transition');
 }
 await wait(300);document.querySelector('.effort-heading').click();await wait(300);
 const [a,b]=Array.from(document.querySelectorAll('.effort-model-list .mi'),e=>e.getBoundingClientRect());
 const gap=b.top-a.bottom;
 if(gap<4||p.lastChild.getAttribute('aria-pressed')!=='true')throw Error('menu '+gap);
 return {gap,marker:getComputedStyle(p,'::after').translate};
 })()`));
 app.quit();
});
