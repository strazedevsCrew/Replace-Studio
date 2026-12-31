require('./stdio-guard');
const {app,BrowserWindow,ipcMain}=require('electron');
const fs=require('fs'),path=require('path'),os=require('os');
app.setPath('userData',fs.mkdtempSync(path.join(os.tmpdir(),'programmer-settings-test-')));
let window;
const errors=[];
process.on('uncaughtException',e=>{console.error(e); app.exit(1)});
setTimeout(()=>{console.error('TEST TIMEOUT');app.exit(1)},45000).unref();
app.whenReady().then(async()=>{
  const html=fs.readFileSync('index.html','utf8').replace('<script src="preferences.js"></script>',`<script>
    window.api = new Proxy({ initialProject:async()=>null, onUpdate:()=>{}, updateState:async()=>({status:'disabled'}), windowState:async()=>({}), discordState:async()=>({}), releaseNotes:async()=>null, preferencesSave:async()=>true, preferencesGit:async()=>'', codexCheck:async()=>({ok:false}), codexStatus:async()=>({loggedIn:false}) }, {get:(o,k)=>o[k] || (k.startsWith('on')?()=>{}:async()=>null)});
  </script><script src="preferences.js"></script>`);
  const file=path.join(__dirname,'settings-test-page.html');fs.writeFileSync(file,html);
  window=new BrowserWindow({show:false,width:1200,height:850,webPreferences:{contextIsolation:false,nodeIntegration:false}});
  window.webContents.on('console-message',(_e,level,message)=>{if(level>=3) errors.push(message)});
  await window.loadFile(file);
  await window.webContents.executeJavaScript(`new Promise(resolve=>setTimeout(resolve,500))`);
  const result=await window.webContents.executeJavaScript(`(async()=>{
    const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
    document.getElementById('app-settings').click();
    assert(document.getElementById('preferences-dialog').open,'gear dialog');
    assert(document.querySelectorAll('#preferences-nav button').length===13,'13 categories');
    for(const button of document.querySelectorAll('#preferences-nav button')) {button.click(); assert(document.querySelector('#preferences-content .preference-row'),'category content '+button.textContent)}
    openPreferences('Editor');
    const size=document.getElementById('pref-editorSize'); size.value='17';size.dispatchEvent(new Event('change')); await new Promise(r=>setTimeout(r,20));
    assert(getComputedStyle(document.getElementById('ta')).fontSize==='17px','editor size applied');
    assert(JSON.parse(localStorage.getItem('replace-studio-preferences')).editorSize===17,'persisted');
    const minimap=document.getElementById('pref-minimap');minimap.click();await new Promise(r=>setTimeout(r,20)); assert(document.getElementById('code-minimap').hidden,'minimap toggle');
    document.getElementById('preferences-search').value='Schrift';document.getElementById('preferences-search').dispatchEvent(new Event('input'));assert(document.querySelectorAll('#preferences-content h2').length>=3,'cross-category search');
    openPreferences('Codex');assert(document.getElementById('pref-model').options.length>10,'models preserved'); assert(document.getElementById('pref-parallel').disabled,'parallel unavailable');
    assert(document.getElementById('preferences-dialog').getBoundingClientRect().right<=innerWidth,'dialog fits');
    openPreferences('Aussehen');return {categories:13,rows:preferenceSchema.reduce((n,c)=>n+c[1].length,0),size:localStorage.getItem('replace-studio-preferences')};
  })()`);
  console.log('PASS',result.categories,result.rows,JSON.stringify(errors));
  window.show(); await new Promise(resolve=>setTimeout(resolve,350));
  fs.writeFileSync(path.join(__dirname,'settings-preview.png'),(await window.webContents.capturePage()).toPNG());
  fs.unlinkSync(file);window.destroy();app.exit(errors.length?1:0);
}).catch(e=>{console.error(e);if(window)window.destroy();app.exit(1)});
