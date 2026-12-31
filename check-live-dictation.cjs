const { app, BrowserWindow } = require('electron');
const fs = require('fs');
app.setPath('userData', fs.mkdtempSync(require('path').join(app.getPath('temp'), 'live-')));
app.whenReady().then(async () => {
  const win = new BrowserWindow({show:false,webPreferences:{offscreen:true}});
  await win.loadFile('index.html');
  const src = fs.readFileSync('renderer.js','utf8');
  const guard = fs.readFileSync('dictation.js','utf8').match(/executeJavaScript\("([^"]+)"\)/)[1];
  const result = await win.webContents.executeJavaScript(`(async()=>{
    const $=s=>document.querySelector(s), promptInput=$('#q'), say=console.log, errMsg=String;
    let emit;
    const api={voiceWindows:async()=>true,voiceStart:async()=>true,voiceStop:async()=>true,onVoice:f=>emit=f};
    ${src.slice(src.indexOf('let dictation = null'),src.indexOf('const folderFilter ='))}
    document.body.append($('#prompt-input'));
    promptInput.textContent='Start';
    promptInput.focus();
    if (document.activeElement !== promptInput || (${guard})) throw Error('chat focus');
    localStorage.voiceMode='windows';
    await voiceButton.onclick();
    if (!(${guard})) throw Error('Windows dictation focus');
    for (const phrase of ['Eins.', 'Zwei.', 'Drei.']) {
      voicePreview.dispatchEvent(new CompositionEvent('compositionstart'));
      voicePreview.value='Entwurf…';
      voicePreview.dispatchEvent(new InputEvent('input',{isComposing:true}));
      voicePreview.value=phrase;
      voicePreview.dispatchEvent(new CompositionEvent('compositionend'));
      await Promise.resolve();
    }
    const done=dictation.done;
    stopVoice();
    await done;
    localStorage.voiceMode='whisper';
    await voiceButton.onclick();
    for(const value of ['Vier.', 'Ende.']) emit({type:'text',value});
    if(voicePreview.value!=='Vier. Ende.') throw Error('preview');
    emit({type:'end'});
    return [promptInput.textContent,voicePreview.hidden,getComputedStyle(promptInput,'::-webkit-scrollbar').width];
  })()`);
  console.log(result);
  require('assert').deepStrictEqual(result,['Start Eins. Zwei. Drei. Vier. Ende.',true,'7px']);
  app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
