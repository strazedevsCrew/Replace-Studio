const {app,BrowserWindow}=require('electron'),fs=require('fs');
const timeout=setTimeout(()=>app.exit(1),25000);
app.whenReady().then(async()=>{
const w=new BrowserWindow({show:false,width:1100,height:700});
await w.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')));
const src=fs.readFileSync('renderer.js','utf8');
await w.webContents.executeJavaScript("var $=s=>document.querySelector(s);var update={},requestingUpdate=false;function promptWorkPending(){return false;}"+src.slice(src.indexOf('function drawUpdate()'),src.indexOf('let receivedUpdateEvent')));
for(const width of [1100,850,600]){w.setSize(width,700);for(const status of ['idle','checking','current','available','downloading','ready','installing','error']){
await w.webContents.executeJavaScript(`update={status:'${status}',version:'2.0.450',percent:63};drawUpdate();$('#upmodal').hidden=true;`);
await new Promise(r=>setTimeout(r,40));
await w.webContents.executeJavaScript(`(()=>{const b=$('#upopen'),label=$('#upopen-label'),r=b.getBoundingClientRect(),controls=$('.window-controls').getBoundingClientRect();if(label.scrollWidth>label.clientWidth||r.right>controls.left||getComputedStyle(b.querySelector('svg')).display==='none'||r.width!==112||r.height!==28)throw Error('Button layout: '+JSON.stringify({status:'${status}',width:innerWidth,r}));if(!b.getAttribute('aria-label'))throw Error('Missing accessible label');})()`);
if(width===1100&&status==='idle')fs.writeFileSync('update-button-450.png',(await w.webContents.capturePage()).toPNG());
}}
console.log('PASS: 24 update-button state/viewport checks');clearTimeout(timeout);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
