const {app,BrowserWindow}=require('electron'),fs=require('fs'),assert=require('assert');
app.setPath('userData',fs.mkdtempSync(require('path').join(require('os').tmpdir(),'nodus662-')));
app.whenReady().then(async()=>{
const w=new BrowserWindow({show:false,webPreferences:{offscreen:true,backgroundThrottling:false}});
await w.loadFile('index.html');
const src=fs.readFileSync('renderer.js','utf8');
const range=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const result=await w.webContents.executeJavaScript(`(async()=>{
const $=s=>document.querySelector(s), promptInput=$('#q'), hideMentions=()=>{},say=()=>{};
let emit;
const api={onVoice:f=>emit=(type,value)=>f({type,value}),voiceStart:async()=>true,voiceStop:async()=>{}};
${range('const isPromptBlock','function slicePromptParts')}
${range('function renderPromptParts','function promptSelection')}
${range('let dictation = null','const folderFilter =')}
const cmp=$('#cmp');document.body.append(cmp);cmp.style.cssText='display:block;width:360px';
await voiceButton.onclick();emit('ready');emit('partial','Heute');
const out=[voiceWave.offsetWidth,getComputedStyle(voiceBars[0]).backgroundColor,getComputedStyle(promptInput,'::before').display];
emit('partial','Heute ist');out.push(promptInput.dataset.voice,promptText());
emit('text','Heute ist es schön');out.push(promptText());
emit('partial','falsch');emit('retry');out.push(promptInput.hasAttribute('data-voice'),dictation.review);
emit('partial','Test');stopVoice(true);emit('text','Test');emit('end');out.push(promptText(),voiceWave.offsetWidth);return out;
})()`);
console.log(result);assert(result[0]>160);assert.deepStrictEqual(result.slice(1),['rgb(255, 255, 255)','none','Heute ist','','Heute ist es schön',false,true,'Heute ist es schön',0]);
app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
