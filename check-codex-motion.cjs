const fs=require('fs'), path=require('path'), {spawnSync}=require('child_process'), assert=require('assert/strict');
const html=fs.readFileSync('index.html','utf8'), source=fs.readFileSync('renderer.js','utf8');
const styles=[...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(m=>m[1]).join('\n');
const actions=source.slice(source.indexOf('let codexMotion ='),source.indexOf('function renderChat()'));
const fixture=path.resolve('.codex-panel-check.html');
fs.writeFileSync(fixture,`<!doctype html><meta charset="utf-8"><style>${styles}</style><button id="codex-open"></button><main style="--chat-width:380px"><nav id="activity-bar"></nav><aside id="side"></aside><section id="mid"></section><section id="ai"><button id="codex-tab"></button><button id="codex-collapse"></button><button id="codex-expand"></button><div id="msgs">Chat</div><textarea id="q">Draft</textarea></section></main><script>
const prefs={reduceMotion:false};const $=s=>document.querySelector(s);function setChatWidth(w){$('main').style.setProperty('--chat-width',w+'px')}
${actions}
(async()=>{const results=[];const wait=()=>new Promise(r=>setTimeout(r,350));
for(const closed of [false,true]){
$('main').classList.toggle('side-closed',closed);setCodexOpen(true,false);const before=$('#mid').getBoundingClientRect().width;
$('#codex-expand').click();$('#codex-collapse').click();results.push($('main').classList.contains('codex-animating'),$('#ai').inert);await wait();
results.push(getComputedStyle($('#ai')).display==='none',$('#mid').getBoundingClientRect().width>before+250,!$('#ai').classList.contains('codex-expanded'),document.activeElement===$('#codex-open'),$('#codex-open').getAttribute('aria-expanded')==='false');
$('#codex-open').click();results.push($('main').classList.contains('codex-animating'),!$('#ai').inert);await wait();results.push(getComputedStyle($('#ai')).display!=='none',Math.abs($('#mid').getBoundingClientRect().width-before)<1,$('#q').value==='Draft',$('#msgs').textContent==='Chat',document.activeElement===$('#q'),$('#codex-open').getAttribute('aria-expanded')==='true');
}
setCodexOpen(false);setCodexOpen(true);setCodexOpen(false);await wait();results.push(getComputedStyle($('#ai')).display==='none',!$('main').classList.contains('codex-animating'));
prefs.reduceMotion=true;setCodexOpen(true);results.push(!$('main').classList.contains('codex-animating'));setCodexOpen(false);results.push(getComputedStyle($('#ai')).display==='none');
document.body.innerHTML='<pre id="results">'+JSON.stringify(results)+'</pre>';})();</script>`);
try{
const run=spawnSync('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless','--no-sandbox','--disable-gpu','--no-first-run','--window-size=1280,900','--user-data-dir='+path.resolve('.codex-panel-check-profile'),'--virtual-time-budget=5000','--dump-dom','file:///'+fixture.replace(/\\/g,'/')],{encoding:'utf8',timeout:25000,maxBuffer:2e6});
if(run.error)throw run.error;const match=run.stdout.match(/<pre id="results">([\s\S]*?)<\/pre>/);assert(match,run.stderr);const results=JSON.parse(match[1]);assert.equal(results.length,34);assert(results.every(Boolean),JSON.stringify(results));console.log('34 panel motion/interaction/layout checks passed');
}finally{fs.unlinkSync(fixture)}
