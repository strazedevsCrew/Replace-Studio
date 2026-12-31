const {app,BrowserWindow,nativeImage}=require('electron'),fs=require('fs'),path=require('path'),assert=require('assert');
app.setPath('userData',fs.mkdtempSync(path.join(require('os').tmpdir(),'nodus660-')));
app.whenReady().then(async()=>{
const w=new BrowserWindow({show:false,width:1300,height:800});
await w.loadFile('index.html');
const test=await w.webContents.executeJavaScript(`(async()=>{
const q=s=>document.querySelector(s);
q('#account-avatar').innerHTML='<span class="account-fallback"><img src="logos/codex.svg"></span>';
q('#tabs').innerHTML='<div class="tab on"><span>2172</span><button class="ib">x</button></div>';
await q('.title-logo').decode();
const get=s=>{let e=q(s),r=e.getBoundingClientRect(),c=getComputedStyle(e);return [r.x,r.y,r.width,r.height,c.filter,c.borderRadius]};
let result=['.title-left > .title-logo','#account-avatar img','#editor-top','.tab.on'].map(get);
document.documentElement.classList.add('pref-light');
return [...result,get('.title-logo')];
})()`);
console.log(test);assert(test[0][0]<20 && test[0][2]===36 && test[1][2]===21 && test[3][0]-test[2][0]>=9 && test[4][4]==='none');
let ico=fs.readFileSync('build/icon-windows.ico');
for(let i=0;i<9;i++){let p=6+i*16,n=ico[p]||256,b=ico.readUInt32LE(p+12)+40;assert(!ico[b+3] && !ico[b+4*(n*n-1)+3]);let count=0;for(let j=0;j<n*n;j++)count+=ico[b+j*4+3]>128;assert(count>n*n*.15 && count<n*n*.5)}
app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
