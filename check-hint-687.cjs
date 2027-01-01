const {app,BrowserWindow}=require('electron')
app.setPath('userData',require('fs').mkdtempSync(require('path').join(app.getPath('temp'),'hint687-')))
app.whenReady().then(async()=>{
 const w=new BrowserWindow({show:false})
 await w.loadFile('index.html')
 const sizes=await w.webContents.executeJavaScript(`(()=>{
 const q=document.querySelector('#q'), a=document.querySelector('#ai')
 q.setAttribute('data-empty','')
 a.classList.remove('chat-empty')
 const hint=()=>getComputedStyle(q,'::before').fontSize
 const s=[hint(),getComputedStyle(q).fontSize]
 a.classList.add('chat-empty')
 return [...s,hint()]
 })()`)
 console.log(sizes)
 app.exit(sizes.join()==='17px,14px,14px'?0:1)
}).catch(e=>{console.error(e);app.exit(1)})
