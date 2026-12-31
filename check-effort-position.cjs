const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html', 'utf8');
const styles = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(x => x[1]).join('\n');
const fixture = path.resolve('.effort-position-check.html');
fs.writeFileSync(fixture, `<!doctype html><meta charset="utf-8"><style>${styles}</style>
<div class="menu effort-menu" style="left:20px;top:20px"><div class="effort-header">
<button class="effort-fast">ϟ</button><button class="effort-heading"><div class="effort-value">Mittel</div><span class="effort-model">GPT-6.1 Sol</span></button><button class="effort-reset">↶</button>
</div><div class="effort-track"><div class="effort-rail"></div></div></div>
<script>
const results=[];
for(const width of [220,256]) for(const name of ['GPT-6.1 Sol','Benutzerdefiniertes Modell mit besonders langem Namen']) {
const menu=document.querySelector('.effort-menu'); menu.style.width=width+'px';
document.querySelector('.effort-model').textContent=name;
const rect=s=>document.querySelector(s).getBoundingClientRect();
const h=rect('.effort-heading'),v=rect('.effort-value'),m=rect('.effort-model'),f=rect('.effort-fast'),r=rect('.effort-reset'),t=rect('.effort-track'),p=rect('.effort-menu');
const center=a=>(a.left+a.right)/2;
results.push({width,name,stacked:m.top>=v.bottom,centered:Math.abs(center(v)-center(h))<1&&Math.abs(center(m)-center(h))<1,sides:f.right<=h.left&&r.left>=h.right,track:t.top>=h.bottom,bounds:m.left>=p.left&&m.right<=p.right});
}
document.body.innerHTML='<pre id="results">'+JSON.stringify(results)+'</pre>';
</script>`);
try {
  const run = spawnSync('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless','--no-sandbox','--disable-gpu','--no-first-run','--user-data-dir='+path.resolve('.effort-check-profile'),'--dump-dom','file:///'+fixture.replace(/\\/g,'/')], { encoding:'utf8',timeout:25000,maxBuffer:2e6 });
  if(run.error) throw run.error;
  const match=run.stdout.match(/<pre id="results">([\s\S]*?)<\/pre>/);
  assert(match,run.stderr);
  const results=JSON.parse(match[1]);
  for(const result of results) for(const key of ['stacked','centered','sides','track','bounds']) assert(result[key],JSON.stringify(result));
  console.log(JSON.stringify(results));
} finally { fs.unlinkSync(fixture); }
