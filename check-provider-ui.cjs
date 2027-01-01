const {app,BrowserWindow}=require('electron');
const fs=require('fs');
app.setPath('userData',fs.mkdtempSync(require('path').join(require('os').tmpdir(),'nodus-provider-')));
app.whenReady().then(async()=>{
  const win=new BrowserWindow({show:false});
  const html=fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
  await win.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(html));
  const src=fs.readFileSync('renderer.js','utf8');
  function part(start,end){const i=src.indexOf(start);return src.slice(i,src.indexOf(end,i));}
  await win.webContents.executeJavaScript(`(async()=>{
    const $=q=>document.querySelector(q), icon=()=>document.createElement('i');
    const set={custom:[],model:'gpt-6-luna',effort:'medium',mode:'read-only'};
    const saveSet=()=>{},closeMenu=()=>{},showEffortMenu=()=>{},refreshUsage=()=>{};
    const api={claudeAuth:async()=> 'Bei Claude anmelden'};
    let mnu,accountMenuOpen=false,codexOK=true,loggedIn=true,usage={ok:true,primary:{used_percent:80}};
    ${part('const el =','\n')}
    ${part('const LIMITEXPRESS =','/* ---------- Projekt')}
    ${part('let accountProfile =','const accountMenu =')}
    ${part('const winName =','\n')}
    ${part('function drawUsageIndicator()', 'let usageRefresh')}
    drawPills();drawAccount();$('#pe').click();
    $('.providers button:last-child').click();
    await Promise.resolve();
    if(set.model!==CLAUDE || !$('.claude-mark') || $('#provider-free').textContent || !$('.effort-header').hidden) throw Error('Claude switch');
    claudeLimits=[{used_percent:25,resets_at:Date.now()/1000+60,window_minutes:300}];
    drawUsageIndicator();
    if($('#provider-free').textContent!=='75 %') throw Error('Claude limit');
    $('.providers button').click();
    if(set.model!=='gpt-6-luna'||!$('#account-avatar img')||!$('#usgb').textContent.includes('20 %')) throw Error('GPT restore');
  })()`);
  console.log('Provider UI passed');app.exit(0);
}).catch(e=>{console.error(e);app.exit(1)});
