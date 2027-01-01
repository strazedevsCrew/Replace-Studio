const {app,BrowserWindow}=require('electron'),fs=require('fs')
app.setPath('userData',fs.mkdtempSync(require('path').join(app.getPath('temp'),'access706-')))
app.whenReady().then(async()=>{
const w=new BrowserWindow({show:false,width:700,height:500})
const css=fs.readFileSync('index.html','utf8').match(/<style[^>]*>[\s\S]*?<\/style>/g).join('')
const js=fs.readFileSync('renderer.js','utf8')
await w.loadURL('data:text/html,'+encodeURIComponent(css+'<div id="cmp"><div class="cr"><button id="pmo" style="position:fixed;bottom:15px">Test</button></div></div>'))
const run=s=>w.webContents.executeJavaScript(s)
await run(`let mnu,mnuButton,chosen,el=(tag,c,t='')=>Object.assign(document.createElement(tag),{className:c,textContent:t}),icon=()=>el('span','ic'),closeMenu=()=>{mnu?.remove();mnu=null}; function menu(btn${js.split('function menu(btn')[1].split('let planMode')[0]}
const MODES = ${js.split('const MODES = ')[1].split('const EFFS')[0]}
function show(){menu(pmo,'Welche Zugriffsrechte soll Codex haben?',MODES,'danger-full-access',i=>chosen=i.id)};true`)
for(const width of [700,340]){
w.setSize(width,500);await new Promise(r=>setTimeout(r,200))
console.log(await run(`show(); letResult=(()=>{let a=mnu.querySelector('.on'),r=[innerWidth,mnu.offsetWidth,mnu.scrollWidth,getComputedStyle(a).color,a.innerText];mnu.querySelector('button.mi').click();return [...r,chosen]})();letResult`))
}
app.quit()
}).catch(e=>{console.error(e);app.exit(1)})

