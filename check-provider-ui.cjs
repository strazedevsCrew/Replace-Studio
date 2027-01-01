const {app,BrowserWindow}=require('electron');
const fs=require('fs');
app.setPath('userData',fs.mkdtempSync(require('path').join(require('os').tmpdir(),'nodus-provider-')));
app.whenReady().then(async()=>{
  const win=new BrowserWindow({show:false});
  const html=fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
  await win.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(html.replace('<head>', '<head><base href="https://example.invalid/">')));
  const src=fs.readFileSync('renderer.js','utf8');
  function part(start,end){const i=src.indexOf(start);return src.slice(i,src.indexOf(end,i));}
  await win.webContents.executeJavaScript(`(async()=>{
    const $=q=>document.querySelector(q), icon=()=>document.createElement('i');
    const set={custom:[],model:'gpt-6-luna',effort:'medium',mode:'read-only'};
    const saveSet=()=>{},closeMenu=()=>{},showEffortMenu=()=>{},refreshUsage=()=>{};
    const api={claudeAuth:async login=>{if(login) throw Error('unexpected login');return 'Angemeldet'},
      copilotAuth:async()=>({status:'Angemeldet',limits:[{used_percent:36}]})};
    let mnu,accountMenuOpen=false,codexOK=true,loggedIn=true,usage={ok:true,primary:{used_percent:80}};
    ${part('const el =','\n')}
    ${part('const LIMITEXPRESS =','/* ---------- Projekt')}
    ${part('let accountProfile =','const accountMenu =')}
    ${part('const winName =','\n')}
    ${part('function drawUsageIndicator()', 'let usageRefresh')}
    drawPills();drawAccount();$('#pe').click();
    const range=$('.effort-slider'),rail=$('.effort-rail');
    for(const [model,max,label] of [['gpt-6.3-astra',4,'Persistent'],['gpt-6.2-sol',3,'Ultra'],['gpt-6-luna',2,'Hoch']]){
      $('.effort-model-list [data-model="'+model+'"]').click();
      if(+range.max!==max) throw Error(model);
      if(max===4){
        range.value=max;range.oninput();range.onchange();
      }
      if($('.composer-model-effort').textContent!==label || !getComputedStyle(rail).backgroundImage.includes('gradient'))throw Error(label);
    }
    const tabs = Array.from(document.querySelectorAll('.providers button'), b => b.getBoundingClientRect());
    if(tabs.length !== 3 || tabs.slice(1).some((r,i) => r.left - tabs[i].right < 4)) throw Error('Provider spacing');
    $('.providers button:nth-child(2)').click();
    await Promise.resolve();
    if(set.model!==CLAUDE || !$('.claude-mark') || $('#provider-free').textContent || !$('.effort-header').hidden) throw Error('Claude switch');
    accounts[CLAUDE].limits=[{used_percent:25,resets_at:Date.now()/1000+60,window_minutes:300}];
    drawUsageIndicator();
    if($('#provider-free').textContent!=='75 %') throw Error('Claude limit');
    $('.providers button:last-child').click();
    await Promise.resolve();
    if(set.model!==COPILOT || $('#provider-free').textContent!=='64 %' ||
      !getComputedStyle($('.claude-mark')).maskImage.includes('copilot') ||
      !getComputedStyle($('.codex-limit-ring'),'::after').maskImage.includes('copilot')) throw Error([set.model,$('#provider-free').textContent,getComputedStyle($('.claude-mark')).maskImage,getComputedStyle($('.codex-limit-ring'),'::after').maskImage].join(' '));
    $('.providers button').click();
    if(set.model!=='gpt-6-luna'||!$('#account-avatar img')||!$('#usgb').textContent.includes('20 %')) throw Error('GPT restore');
    $('.providers button:nth-child(2)').click();
    await Promise.resolve();
    if($('#provider-free').textContent!=='75 %'||!$('#login').hidden) throw Error('Claude restore');
  })()`);
  console.log('Provider UI passed');app.exit(0);
}).catch(e=>{console.error(e);app.exit(1)});
