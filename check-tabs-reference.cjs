const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const assert = require('node:assert/strict');
const fixture = path.resolve('.tabs-reference-check.html');
const styles = [...fs.readFileSync('index.html', 'utf8').matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(m => m[1]).join('\n');
fs.writeFileSync(fixture, `<!doctype html><meta charset="utf-8"><style>${styles}</style><div id="editor-top"><div id="tabs">${['index.html','test.html','style.css','skoliosetherapie-backnang.html','script.js','Roboto-500.ttf'].map((n,i)=>`<div class="tab ${i===4?'on':''}"><span style="width:15px">◇</span><span class="tab-name">${n}</span><button class="ib">×</button></div>`).join('')}</div></div><script>
const results=[];for(const compact of [false,true]){document.body.classList.toggle('compact-layout',compact);const tab=document.querySelector('.tab'),s=getComputedStyle(tab);results.push({compact,height:tab.getBoundingClientRect().height,font:s.fontSize,family:s.fontFamily,bar:document.querySelector('#editor-top').getBoundingClientRect().height});}document.body.innerHTML='<pre id="results">'+JSON.stringify(results)+'</pre>';
</script>`);
try {
 const run=spawnSync('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless','--no-sandbox','--disable-gpu','--no-first-run','--user-data-dir='+path.resolve('.tabs-reference-profile'),'--dump-dom','file:///'+fixture.replace(/\\/g,'/')],{encoding:'utf8',timeout:25000,maxBuffer:2e6});
 if(run.error)throw run.error;
 const match=run.stdout.match(/<pre id="results">([\s\S]*?)<\/pre>/);assert(match,run.stderr);
 const results=JSON.parse(match[1]);for(const r of results){assert.equal(r.height,26);assert.equal(r.font,'14px');assert.equal(r.bar,36);assert(r.family.includes('Segoe UI'));}console.log(JSON.stringify(results));
}finally{fs.unlinkSync(fixture);}
