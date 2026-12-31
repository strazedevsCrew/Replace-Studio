const {app, BrowserWindow, ipcMain} = require('electron');
const fs = require('fs'), path = require('path'), assert = require('assert');
app.commandLine.appendSwitch('use-fake-device-for-media-stream');
app.disableHardwareAcceleration();
app.whenReady().then(async () => {
  const win = new BrowserWindow({show:false, webPreferences:{partition:"speech-test",preload:path.resolve('preload.js'),backgroundThrottling:false}});
  const main = fs.readFileSync('main.js','utf8');
  const testSession = win.webContents.session;
  eval(main.slice(main.indexOf('  const permissions = require'),main.indexOf('  createWindow(); initUpdates')).replace("require('electron').session.defaultSession","testSession").replace('index.html','speech-test.html'));
  let n = 0;
  ipcMain.handle('voice:start',()=>true);
  ipcMain.handle('voice:stop',()=>true);
  ipcMain.handle('voice:audio',(e, audio)=>{
    console.log(audio.constructor.name,audio.length);
    assert(audio instanceof Float32Array);
    setTimeout(()=>e.sender.send('voice:event',{type:'text',value:'Teil'+(++n)}),50);
    return true;
  });
  const js = fs.readFileSync('renderer.js','utf8');
  await win.loadFile('speech-test.html');
  const result = await win.webContents.executeJavaScript(`(async()=>{
    const $ = sel=>document.querySelector(sel), promptInput=$('#q'), say=console.log, errMsg=String;
    localStorage.voiceMode='whisper';
    ${js.slice(js.indexOf('let dictation = null;'),js.indexOf('const folderFilter ='))}
    await voiceButton.onclick();
    const s=dictation;
    await beginCapture(s);
    if(!s.node) throw Error('capture failed');
    await new Promise(resolve=>setTimeout(resolve,800));
    if (!s.size && !s.busy) throw Error('No worklet samples');
    for(let i=0;i<2;i++){
      for(let j=0;j<20;j++) captureBlock(s,new Float32Array(512).fill(.1));
      if(!i) flushPhrase(s);
    }
    stopVoice();
    await s.done;
    return promptInput.textContent;
  })()`);
  console.log(result);
  assert(result.startsWith('Vorher Teil1 Teil2'));
  app.exit(0);
}).catch(e=>{console.error(e);app.exit(1)});
setTimeout(()=>app.exit(2),15000);
