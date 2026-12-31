const {app,BrowserWindow}=require('electron'),fs=require('fs'),path=require('path'),assert=require('assert');
app.setPath('userData',fs.mkdtempSync(path.join(require('os').tmpdir(),'nodus661-')));
app.whenReady().then(async()=>{
const w=new BrowserWindow({show:false,webPreferences:{offscreen:true,backgroundThrottling:false}});
w.webContents.on('paint',()=>{});await w.loadFile('index.html');
const src=fs.readFileSync('renderer.js','utf8');
const result=await w.webContents.executeJavaScript(`(async()=>{
const prefs={reduceMotion:false},editorReducedMotion={matches:false},$=s=>document.querySelector(s),wait=ms=>new Promise(r=>setTimeout(r,ms));
${src.split('\n').find(l=>l.startsWith('const el ='))}
${src.slice(src.indexOf('function showActivity('),src.indexOf('function durationLabel('))}
const a=el('div','m a running'),ans=el('div','answer'),toggle=el('button','activity-toggle');
${src.slice(src.indexOf("  const dots = el('span', 'activity-dots')"),src.indexOf('  toggle.append(dots'))}
toggle.append(dots);a.append(toggle,ans);a.style.cssText='position:fixed;width:260px;left:0;top:0';document.body.prepend(a);
const b={a,ans,x:{},activityDelayElapsed:true},cur=b;
showActivity(b,'Erste Meldung');
await wait(850);
const copy=b.activityCopy,h=copy.offsetHeight;
showActivity(b,'Zwischenstand');showActivity(b,'Neue Meldung');
while(!b.activityFade)await wait(15);
showActivity(b,'Mehrere Zeilen mit einer sehr langen Meldung und einem Dateinamen.');
await b.activityFade.finished;await wait(90);
const mid=copy.offsetHeight,opacity=getComputedStyle(copy.lastChild).opacity;
await wait(800);
const results=[dots.getAnimations({subtree:true}).length,h,mid,copy.offsetHeight,opacity,copy.textContent,getComputedStyle(copy.lastChild).opacity];
prefs.reduceMotion=true;showActivity(b,'Kurz');await wait(500);results.push(copy.textContent,copy.childElementCount);
prefs.reduceMotion=false;showActivity(b,'Stop');while(!b.activityFade)await wait(15);clearActivity(b);await wait(230);results.push(copy.textContent,getComputedStyle(copy).opacity);return results;
})()`);
console.log(result);
assert(result[0]===3&&result[1]<result[2]&&result[2]<result[3]&&result[4]==0&&result[5].startsWith('Mehrere')&&result[6]==1&&result[7]==='Kurz'&&!result[8]&&result[9]==='Kurz'&&result[10]==1);
app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
