const {app,BrowserWindow}=require('electron'),fs=require('fs');
const timeout=setTimeout(()=>app.exit(1),20000);
app.whenReady().then(async()=>{
 const win=new BrowserWindow({show:false,width:1000,height:750,webPreferences:{sandbox:true}});
 await win.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')));
 for(const kind of ['up','news']) {
  await win.webContents.executeJavaScript(`(()=>{
   document.querySelector('#upmodal').hidden=${kind!=='up'};
   document.querySelector('#news-modal').hidden=${kind!=='news'};
   document.querySelector('#uptitle').textContent='Bereit für den Neustart';
   document.querySelector('#uptext').textContent='Dein Update ist geladen. Starte Nexcode neu, um die neue Version zu verwenden.';
   document.querySelector('#upversion').hidden=false;
   document.querySelector('#upversion').textContent='Version 2.0.446';
   document.querySelector('#upbtn').hidden=false;
   document.querySelector('#upbtn').textContent='Jetzt neu starten';
   document.querySelector('#news-version').textContent='2.0.446';
   document.querySelector('#news-heading').textContent='Update-Cards wieder wie zuvor';
   document.querySelector('#news-intro').textContent='Beide Update-Cards sind vollständig neu gestaltet.';
   document.querySelector('#news-sections').innerHTML='<section><h3>Klarer Update-Dialog</h3><p>Eine großzügige Kopfzeile, gut lesbare Statusmeldungen und ein fester Aktionsbereich begleiten Download und Neustart.</p></section><section><h3>Neuigkeiten im gleichen Design</h3><p>Einheitliche Farben, Abstände und Buttons.</p></section>';
   document.querySelectorAll('#upmodal,#upcard,#news-modal,#news-card').forEach(e=>e.style.animation='none');
  })()`);
  await new Promise(resolve=>setTimeout(resolve,200));
  const result=await win.webContents.executeJavaScript(`(()=>{const e=document.querySelector('${kind==='up'?'#upcard':'#news-card'}'),r=e.getBoundingClientRect();if(r.width<300||r.height<100||getComputedStyle(e).borderTopWidth!=='0px'||e.scrollWidth>e.clientWidth)throw Error('Invalid card layout');return {width:r.width,height:r.height};})()`);
  fs.writeFileSync('update-'+kind+'-446.png',(await win.webContents.capturePage()).toPNG());
  console.log(kind,JSON.stringify(result));
 }
 clearTimeout(timeout);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
