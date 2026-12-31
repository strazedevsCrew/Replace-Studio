const {app,BrowserWindow}=require('electron'),fs=require('fs');
const timeout=setTimeout(()=>app.exit(1),25000);
app.whenReady().then(async()=>{
const w=new BrowserWindow({show:false,width:900,height:700});
await w.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')));
const src=fs.readFileSync('renderer.js','utf8');
await w.webContents.executeJavaScript("var $=s=>document.querySelector(s);var update={},requestingUpdate=false;function promptWorkPending(){return false;}"+src.slice(src.indexOf('function drawUpdate()'),src.indexOf('let receivedUpdateEvent')));
for(const width of [900,360]){w.setSize(width,700);for(const status of ['checking','current','downloading','ready','error']){
await w.webContents.executeJavaScript(`update={status:'${status}',version:'2.0.454',percent:63};drawUpdate();$('#upmodal').hidden=false;for(const e of [$('#upmodal'),$('#upcard')])e.style.animation='none';`);
await new Promise(r=>setTimeout(r,250));
const result=await w.webContents.executeJavaScript(`(()=>{const c=$('#upcard'),r=c.getBoundingClientRect();if(c.scrollWidth>c.clientWidth||r.right>innerWidth||r.bottom>innerHeight||getComputedStyle(c).borderTopWidth!=='0px')throw Error('Overflow or border');return [r.width,r.height]})()`);
fs.appendFileSync('update-layout-454.log',JSON.stringify({width,status,result})+'\n');
if(width===900&&status==='current')fs.writeFileSync('update-redesign-454.png',(await w.webContents.capturePage()).toPNG());
}}
clearTimeout(timeout);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
