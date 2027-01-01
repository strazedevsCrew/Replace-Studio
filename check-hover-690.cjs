const {app,BrowserWindow}=require('electron'),fs=require('fs');
app.setPath('userData',fs.mkdtempSync(require('path').join(app.getPath('temp'),'hover690-')));
app.whenReady().then(async()=>{
const w=new BrowserWindow({show:false}), c=w.webContents;
const html=fs.readFileSync('index.html','utf8');
const css=[...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m=>m[1]).join('\n')+fs.readFileSync('preferences.css','utf8');
await w.loadURL('data:text/html,'+encodeURIComponent('<style>'+css.replaceAll(':hover','.simulateHover')+'*{transition:none!important}</style><div id="ai">'+html.slice(html.indexOf('<div class="ah">'),html.indexOf('<div id="chat-actions"'))+'</div><div class="menu effort-menu"><div class="effort-model-list"><button class="mi">Test</button></div></div>'));
await c.executeJavaScript(`for(const light of [false,true]){
document.body.classList.toggle('pref-light',light);
for(const b of document.querySelectorAll('.ib,.mi')){
b.classList.remove('simulateHover');
const bg=()=>getComputedStyle(b).backgroundColor, before=bg();
b.classList.add('simulateHover');
if(b.matches('.mi')?before===bg():bg()!=='rgba(0, 0, 0, 0)')throw Error(b.id+bg())
}
}`);
console.log('PASS');app.quit()
}).catch(e=>{console.error(e);app.exit(1)})
