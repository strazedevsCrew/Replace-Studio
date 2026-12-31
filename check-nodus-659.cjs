const {app, BrowserWindow} = require('electron');
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'nodus-659-'));
app.setPath('appData', temp);
app.setPath('userData', temp);
BrowserWindow.prototype.show = function () {};
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
app.once('browser-window-created', (_, win) => {
  const web = win.webContents;
  web.on('console-message', (_, level, message, line) => { if (level >= 3) console.error(line, message.slice(0,200)); });
  web.once('did-finish-load', async () => {
    const run = script => web.executeJavaScript(script);
    await wait(1400);
    console.log(await run(`[typeof drawAccount, typeof voiceButton, typeof setChatPopover, document.querySelectorAll('dialog[open]').length]`));
    await run(`document.querySelectorAll('dialog[open]').forEach(d=>d.close());loggedIn=true; drawAccount();setCodexOpen(true,false);true`);
    await wait(750);
    console.log(await run(`['#account-avatar img','#chat-account img','.title-right .title-logo','#voice-input'].map(s=>[s,$(s).offsetWidth,$(s).naturalWidth])`));
    web.debugger.attach('1.3');
    const rpc = (name, args) => web.debugger.sendCommand(name, args);
    await rpc('DOM.enable'); await rpc('CSS.enable');
    const {root} = await rpc('DOM.getDocument');
    for (const id of ['account-avatar','chat-account','codex-limit']) {
      const {nodeId} = await rpc('DOM.querySelector', {nodeId:root.nodeId,selector:'#'+id});
      await rpc('CSS.forcePseudoState', {nodeId,forcedPseudoClasses:['hover']});
      await wait(300);
      const state = await run(`(()=>{const b=$('#${id}');return [b.matches(':hover'),getComputedStyle(b).backgroundColor,getComputedStyle(b).filter,b.ariaExpanded]})()`);
      console.log(id, state);
      await rpc('CSS.forcePseudoState', {nodeId,forcedPseudoClasses:[]});
      if (state[2] !== 'brightness(1.45)' || state[3] !== 'false') throw Error('Hover opened card');
      const opened = await run(`$('#${id}').click(); $('#${id}').ariaExpanded`);
      if (opened !== 'true') throw Error('Click failed: '+id);
      await run(`$('#${id}').click()`);
    }
    web.debugger.detach();
    await run(`setPrompt('Test'); $('#voice-input').click()`);
    await wait(1500);
    console.log(await run(`[voiceButton.ariaLabel, !!dictation?.timer,voiceBars.at(-1).offsetLeft,voiceButton.offsetWidth]`));
    await run(`if(dictation) voiceButton.click()`);
    await wait(1000);
    console.log(await run(`[voiceButton.ariaPressed,$('#q').textContent.startsWith('Test')]`));
    if (!await run("!dictation && voiceButton.ariaPressed==='false'")) throw Error('Stop failed');
    const original = fs.readFileSync;
    const wave = path.join(temp, 'speech.wav');
    require('node:child_process').execFileSync('powershell.exe',['-NoProfile','-Command',      'Add-Type -AssemblyName System.Speech; $s=New-Object System.Speech.Synthesis.SpeechSynthesizer; $s.SelectVoice("Microsoft Hedda Desktop"); $s.SetOutputToWaveFile($env:WAVE); $s.Speak("Hallo Welt. Das ist ein Test."); $s.Dispose()'],{windowsHide:true,env:{...process.env,WAVE:wave}});
    fs.readFileSync = function(file, ...args) {
      const data = original(file,...args);
      return String(file).endsWith('dictation.ps1') ? data.replace('::Run($null)','::Run($env:WAVE)') : data;
    };
    process.env.WAVE = wave;
    await run("setPrompt('Test');voiceButton.click()");
    await wait(3500);
    fs.readFileSync = original;
    if (!await run("/^Test Hallo Welt das ist ein Test/i.test(promptInput.textContent)")) throw Error('Dictation failed');
    console.log('German dictation passed');
    app.exit();
  });
});
require('./main');
