require('./stdio-guard');
const {app,BrowserWindow,ipcMain}=require('electron');
const fs=require('fs'),os=require('os'),path=require('path');
const testRoot=fs.mkdtempSync(path.join(os.tmpdir(),'programmer-prefs-integration-'));
app.setPath('appData',testRoot);app.setPath('userData',path.join(testRoot,'data'));
const handlers=new Map(),originalHandle=ipcMain.handle.bind(ipcMain);
ipcMain.handle=(name,handler)=>{handlers.set(name,handler);return originalHandle(name,handler)};
const failures=[];
process.on('uncaughtException',e=>{console.error(e);app.exit(1)});
setTimeout(()=>{console.error('Integration timeout');app.exit(1)},45000).unref();
require('./main');
app.whenReady().then(async()=>{
  const w=BrowserWindow.getAllWindows()[0];
  w.webContents.on('console-message',(_e,level,message)=>{if(level>=3) failures.push(message)});
  if(w.webContents.isLoading()) await new Promise(r=>w.webContents.once('did-finish-load',r));
  const event={sender:w.webContents};
  const save=handlers.get('preferences:save');
  await save(event,{encoding:'utf16le',eol:'CRLF',autoUpdates:false,miniShortcut:'Control+Alt+Y'});
  await handlers.get('fs:write')(event,testRoot,'sample.txt','Grüße\nZeile');
  const content=await handlers.get('fs:read')(event,testRoot,'sample.txt');
  if(content!=='Grüße\r\nZeile')throw Error('encoding / CRLF round trip');
  let rejected=false;try{await handlers.get('fs:write')(event,testRoot,'../escape.txt','x')}catch{rejected=true}if(!rejected)throw Error('path traversal accepted');
  rejected=false;try{await save(event,{updateUrl:'http://example.com',miniShortcut:'Control+Alt+Y'})}catch{rejected=true}if(!rejected)throw Error('insecure feed accepted');
  await fs.promises.mkdir(path.join(testRoot,'hidden'));await fs.promises.mkdir(path.join(testRoot,'visible'));
  await save(event,{encoding:'utf8',excluded:'hidden',autoUpdates:false,miniShortcut:'Control+Alt+Y'});
  const tree=await handlers.get('fs:list')(event,testRoot);if(tree.some(n=>n.name==='hidden')||!tree.some(n=>n.name==='visible'))throw Error('file exclusions');
  await w.webContents.executeJavaScript(`new Promise(resolve=>setTimeout(resolve,500))`);
  const result=await w.webContents.executeJavaScript(`(async()=>{
    document.getElementById('app-settings').click();if(!document.getElementById('preferences-dialog').open)throw Error('real gear / preload');
    openPreferences('Editor'); const input=document.getElementById('pref-editorSize');input.value='18';await input.onchange();
    if(getComputedStyle(document.getElementById('ta')).fontSize!=='18px')throw Error('real applied setting');
    return JSON.parse(localStorage.getItem('replace-studio-preferences')).editorSize;
  })()`);
  if(result!==18)throw Error('real persistence');
  console.log('PASS real IPC, settings persistence, UTF-16 / CRLF, path traversal, feed validation, exclusions',JSON.stringify(failures));
  for(const win of BrowserWindow.getAllWindows())win.destroy();app.exit(failures.length?1:0);
}).catch(e=>{console.error(e);for(const w of BrowserWindow.getAllWindows())w.destroy();app.exit(1)});

dsafa