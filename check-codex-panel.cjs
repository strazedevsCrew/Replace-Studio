const fs=require('fs'), path=require('path'), {spawnSync}=require('child_process'), assert=require('assert/strict');
const html=fs.readFileSync('index.html','utf8'), source=fs.readFileSync('renderer.js','utf8');
const styles=[...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(m=>m[1]).join('\n');
const actions=source.slice(source.indexOf('function setCodexOpen('),source.indexOf('function renderChat()'));
const fixture=path.resolve('.codex-panel-check.html');
fs.writeFileSync(fixture,`<!doctype html><meta charset="utf-8"><style>${styles}</style><button id="codex-open"></button><main style="--chat-width:380px"><nav id="activity-bar"></nav><aside id="side"></aside><section id="mid"></section><section id="ai"><button id="codex-tab"></button><button id="codex-collapse"></button><button id="codex-expand"></button><div id="msgs">Chat</div><textarea id="q">Draft</textarea></section></main><script>
let codexMotion=null; const prefs={reduceMotion:true}; const $=s=>document.querySelector(s);function setChatWidth(w){$('main').style.setProperty('--chat-width',w+'px')}
${actions}
const results=[];
for(const closed of [false,true]){
$('main').classList.toggle('side-closed',closed);setCodexOpen(true,false);const before=$('#mid').getBoundingClientRect().width;
$('#codex-expand').click();
const panel=$('#ai').getBoundingClientRect(),workspace=$('main').getBoundingClientRect();
const assertPanel=[Math.abs(panel.left-workspace.left-48)<1,Math.abs(panel.right-workspace.right)<1,Math.abs(panel.top-workspace.top)<1,Math.abs(panel.bottom-workspace.bottom)<1];results.push(...assertPanel);
$('#codex-expand').click();results.push(Math.abs($('#ai').getBoundingClientRect().width-380)<1);
$('#codex-expand').click();$('#codex-collapse').click();
results.push(getComputedStyle($('#ai')).display==='none',$('#mid').getBoundingClientRect().width>before+250,!$('#ai').classList.contains('codex-expanded'),document.activeElement===$('#codex-open'),$('#codex-open').getAttribute('aria-expanded')==='false');
$('#codex-open').click();results.push(getComputedStyle($('#ai')).display!=='none',Math.abs($('#mid').getBoundingClientRect().width-before)<1,$('#q').value==='Draft',$('#msgs').textContent==='Chat',document.activeElement===$('#q'),$('#codex-open').getAttribute('aria-expanded')==='true');
}document.body.innerHTML='<pre id="results">'+JSON.stringify(results)+'</pre>';</script>`);
try{
const run=spawnSync('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless','--no-sandbox','--disable-gpu','--no-first-run','--window-size=1280,900','--user-data-dir='+path.resolve('.codex-panel-check-profile'),'--dump-dom','file:///'+fixture.replace(/\\/g,'/')],{encoding:'utf8',timeout:25000,maxBuffer:2e6});
if(run.error)throw run.error;const match=run.stdout.match(/<pre id="results">([\s\S]*?)<\/pre>/);assert(match,run.stderr);const results=JSON.parse(match[1]);assert.equal(results.length,32);assert(results.every(Boolean),JSON.stringify(results));console.log('32 panel interaction/layout checks passed');
}finally{fs.unlinkSync(fixture)}
