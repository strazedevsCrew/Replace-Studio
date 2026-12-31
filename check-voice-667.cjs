const {app,BrowserWindow}=require('electron'),fs=require('fs'),assert=require('assert');
app.setPath('userData',fs.mkdtempSync(require('path').join(require('os').tmpdir(),'nodus667-')));
app.whenReady().then(async()=>{
const w=new BrowserWindow({show:false,webPreferences:{offscreen:true,backgroundThrottling:false}});
await w.loadFile('index.html');
const src=fs.readFileSync('renderer.js','utf8');
const range=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const result=await w.webContents.executeJavaScript(`(async()=>{
const $=s=>document.querySelector(s), promptInput=$('#q'), hideMentions=()=>{},say=()=>{},errMsg=e=>e.message;
let emit, windows=0, stops=0;
const api={voiceChoose:async()=> 'local',voiceWindows:async()=>++windows,onVoice:f=>emit=(type,value)=>f({type,value}),voiceStart:async()=>true,voiceStop:async()=>{stops++}};
${range('const isPromptBlock','function slicePromptParts')}
${range('function renderPromptParts','function promptSelection')}
${range('let dictation = null','const folderFilter =')}
const cmp=$('#cmp');document.body.append(cmp);cmp.style.cssText='display:block;width:360px';
await voiceButton.onclick();emit('ready');emit('partial','H');emit('partial','Heute');
if(promptText() || !voicePause.offsetWidth || voicePause.getBoundingClientRect().right > $('#send').getBoundingClientRect().left) throw Error('preview or pause layout');
await new Promise(r=>setTimeout(r,300));
const out=[voiceWave.offsetWidth,voiceLine.getTotalLength()<6,promptText()];
emit('level',80);await new Promise(r=>setTimeout(r,200));out.push(voiceLine.getTotalLength()>10);
emit('partial','Heute ist');emit('text','Heute ist es schön');emit('partial','Hallo');emit('retry');
out.push(promptText(),dictation.review);emit('partial','Welt');voicePause.click();voicePause.click();emit('end');out.push(promptText());
if(stops!==1 || !voicePause.hidden || dictation) throw Error('pause');
await voiceButton.onclick();emit('partial','Test');promptInput.dispatchEvent(new InputEvent('beforeinput'));promptInput.textContent='Korrektur';emit('text','Fehler');emit('end');out.push(promptText());
localStorage.voiceMode='windows';await voiceButton.onclick();out.push(windows,document.activeElement===promptInput);
if(!$('#chat-actions #chat-account') || $('.ah #chat-account')) throw Error('account location');
promptInput.dispatchEvent(new InputEvent('beforeinput'));
emit('meter',80);await new Promise(r=>setTimeout(r,200));
if(!dictation?.windows || voiceLine.getTotalLength()<10 || voicePause.hidden || !voiceWave.offsetWidth) throw Error('Windows meter');
voicePause.click();
if(dictation || promptText()!=='Korrektur') throw Error('Windows pause');
api.voiceChoose=async()=> 'auto';
localStorage.voiceMode='local';
await voiceButton.onclick();emit('partial','weiter');emit('error','Fehler');
if(windows!==1 || !dictation.automatic) throw Error('early fallback');
emit('end');emit('end');
await new Promise(r=>setTimeout(r,0));
if(windows!==2 || !dictation?.windows || localStorage.voiceMode!=='windows' || promptText()!=='Korrektur weiter') throw Error('fallback');
emit('meter-end');
await voiceButton.onclick();
promptInput.dispatchEvent(new FocusEvent('blur'));
if(windows!==3 || dictation) throw Error('remember Windows '+[windows,dictation?.windows,document.activeElement.id]);
for(const mode of ['offline','auto','auto']){
  localStorage.voiceMode=mode;await voiceButton.onclick();emit('error','Fehler');
  if(mode==='auto') stopVoice(stops>2);
  emit('end');
  if(windows!==3 || dictation) throw Error('unexpected restart');
}
api.voiceStart=async()=>false;await voiceButton.onclick();emit('meter-end');
if(windows!==4 || dictation) throw Error('failed start');
return out;
})()`);
console.log(result);assert(result[0]>160);assert.deepStrictEqual(result.slice(1),[true,'Heute',true,'Heute ist es schön Hallo',true,'Heute ist es schön Hallo Welt','Korrektur',1,true]);
app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
