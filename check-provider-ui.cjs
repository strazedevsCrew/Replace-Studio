const {app,BrowserWindow}=require('electron');
const fs=require('fs');
app.disableHardwareAcceleration();
app.commandLine.appendSwitch('in-process-gpu');
app.commandLine.appendSwitch('no-sandbox');
app.setPath('userData',fs.mkdtempSync(require('path').join(require('os').tmpdir(),'nodus-provider-')));
app.whenReady().then(async()=>{
  const win=new BrowserWindow({show:false});
  const html=fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
  const page = html.replace('<head>', '<head><base href="https://example.invalid/">');
  await win.loadURL('data:text/html;charset=utf-8;base64,' + Buffer.from(page).toString('base64'));
  const src=fs.readFileSync('renderer.js','utf8');
  function part(start,end){const i=src.indexOf(start);return src.slice(i,src.indexOf(end,i));}
  await win.webContents.executeJavaScript(`(async()=>{
    const $=q=>document.querySelector(q), icon=()=>document.createElement('i');
    const set={custom:[],model:'gpt-6-luna',effort:'medium',mode:'read-only'};
    const prefs={reduceMotion:false};
    const saveSet=()=>{},closeMenu=()=>{},showEffortMenu=()=>{},refreshUsage=()=>{};
    const api={claudeAuth:async login=>{if(login) throw Error('unexpected login');return 'Angemeldet'},
      openExternal:async url=>{openedUrl=url},
      copilotAuth:async()=>({status:'Angemeldet',limits:[{used_percent:36}]})};
    let mnu,openedUrl,accountMenuOpen=false,codexOK=true,loggedIn=true,usage={ok:true,primary:{used_percent:80}};
    const chatIcons={image:name=>{const img=document.createElement('img');img.dataset.name=name;return img}};
    ${part('const el =','\n')}
    ${part('const LIMITEXPRESS =','/* ---------- Projekt')}
    ${part('let accountProfile =','const accountMenu =')}
    ${part('const winName =','\n')}
    ${part('function fmtDur(', 'function limitResetText()')}
    ${part('function limitRow(', 'function drawUsageIndicator()')}
    ${part('function drawUsage()', 'let usageAnimation')}
    ${part('function drawUsageIndicator()', 'let usageRefresh')}
    drawPills();drawAccount();$('#pe').click();
    const express = $('.effort-model-list [data-model="limitexpress"]');
    express.click();
    for (const entry of [express, $('.effort-heading')]) {
      const logo = getComputedStyle(entry, '::before');
      if (logo.content === 'none' || !logo.maskImage.includes('icons-chat/openai.svg')) throw Error('Limitexpress logo');
    }
    const range=$('.effort-slider'),rail=$('.effort-rail');
    for(const [model,max,label] of [['gpt-6.3-astra',4,'Persistent'],['gpt-6.2-sol',3,'Ultra'],['gpt-6-luna',2,'Hoch']]){
      $('.effort-model-list [data-model="'+model+'"]').click();
      if(+range.max!==max) throw Error(model);
      if(max===4){
        range.value=max;range.oninput();range.onchange();
      }
      if($('.composer-model-effort').textContent!==label || getComputedStyle(rail,'::before').backgroundColor!=='rgb(0, 138, 255)')throw Error(label);
    }
    const tabs = Array.from(document.querySelectorAll('.providers button'), b => b.getBoundingClientRect());
    if(tabs.length !== 3 || tabs.slice(1).some((r,i) => r.left - tabs[i].right < 4)) throw Error('Provider spacing');
    function checkExpress(logo,level) {
      const row = $('.effort-model-list [data-express="true"]');
      if(!row || $('.effort-header').hidden || !$('.effort-options').hidden) throw Error('provider default');
      row.click();
      for (const entry of [row, $('.effort-heading')]) {
        if(!getComputedStyle(entry,'::before').maskImage.includes(logo)) throw Error(logo);
      }
      if($('.effort-options').hidden || range.max!=='2' || selectedModelName()!=='Limitexpress' || !$('#pmo').hidden) throw Error('express controls');
      range.value=level;range.oninput();range.onchange();
      $('.effort-model-list [data-express="false"]').click();
      if(providerExpress() || !$('.effort-options').hidden) throw Error('normal');
      row.click();
      if(selectedEffort().id!==EFFS[level].id) throw Error('level');
    }
    const route=(provider,priority,text='Hallo')=>chooseLimitexpressModel({provider,priority,text}).model;
    if(route(CLAUDE,'low')!=='haiku'||route(CLAUDE,'medium')!=='sonnet'||route(CLAUDE,'medium','Debug')!=='opus'||route(CLAUDE,'high')!=='opus'||route(COPILOT,'low')!=='auto')throw Error('routing');
    $('.providers button:nth-child(2)').click();
    const accountMark = $('#account-avatar .claude-mark');
    if (!accountMark || getComputedStyle(accountMark).backgroundColor !== 'rgb(217, 119, 87)')
      throw Error('Claude account icon before auth response');
    await new Promise(resolve => setTimeout(resolve, 0));
    if(set.model!==CLAUDE || !$('.claude-mark') || $('#provider-free').textContent || $('.effort-header').hidden) throw Error('Claude switch');
    for(const key of ['haiku','sonnet','opus','']){
      $('.effort-model-list [data-key="'+key+'"]').click();
      if(selectedClaude().key!==key || $('.effort-model-list [aria-pressed=true]').dataset.key!==key ||
        !$('.composer-model-name').textContent.includes(selectedClaude().n)) throw Error('Claude '+key);
    }
    await updateProvider(false);
    if($('.claude-status').textContent!=='Angemeldet') throw Error('Claude status');
    accounts[CLAUDE].status='Bei Claude Code anmelden';
    drawAccount();
    if($('.claude-action').textContent!=='Anmelden') throw Error('Login action');
    await updateProvider(false);
    checkExpress('claude.svg',2);
    accounts[CLAUDE].limits=[{used_percent:25,resets_at:Date.now()/1000+60,window_minutes:300}];
    drawUsageIndicator();
    if($('#provider-free').textContent!=='75 %') throw Error('Claude limit');
    accounts[CLAUDE].limits.unshift({used_percent:10,resets_at:Date.now()/1000+86400,window_minutes:10080});
    drawUsage();
    const rows = [...$('#usg').querySelectorAll('.claude-limit-row')];
    if(rows.length!==2 || rows[0].querySelector('.bar2 i').style.width!=='25%' ||
       !rows[0].querySelector('.claude-limit-reset') || !rows[1].textContent.includes('Wöchentlich · alle Modelle') ||
       !rows[1].textContent.includes('10 %') || rows[0].querySelector('img').dataset.name!=='stoppuhr_gelb' ||
       limitRow({used_percent:100},true).querySelector('img').dataset.name!=='stoppuhr_rot') throw Error('Claude usage rows');
    $('.claude-usage-header button').click();
    if(openedUrl!=='https://claude.ai/settings/usage') throw Error('Claude usage link');
    $('.providers button:last-child').click();
    await new Promise(resolve => setTimeout(resolve, 0));
    if(set.model!==COPILOT || $('#provider-free').textContent!=='64 %' ||
      !getComputedStyle($('.claude-mark')).maskImage.includes('copilot') ||
      !getComputedStyle($('.codex-limit-ring'),'::after').maskImage.includes('copilot')) throw Error([set.model,$('#provider-free').textContent,getComputedStyle($('.claude-mark')).maskImage,getComputedStyle($('.codex-limit-ring'),'::after').maskImage].join(' '));
    checkExpress('copilot-16.svg',0);
    $('.providers button').click();
    if(set.model!=='gpt-6-luna'||!$('#account-avatar img')||!$('#usgb').textContent.includes('20 %')) throw Error('GPT restore');
    $('.providers button:nth-child(2)').click();
    await new Promise(resolve => setTimeout(resolve, 0));
    if(!providerExpress() || selectedEffort().id!=='high' || $('#provider-free').textContent!=='75 %'||!$('#login').hidden) throw Error('Claude restore');
    const menu = $('.effort-menu');
    const providerButtons = [...$('.providers').children];
    providerButtons[0].click();
    menu.getAnimations().forEach(animation => animation.finish());
    const gptHeight = menu.offsetHeight;
    set[CLAUDE + 'Express'] = false;
    providerButtons[1].click();
    const resize = menu.getAnimations()[0];
    if (!resize) throw Error('Missing provider resize');
    resize.currentTime = 80;
    const inFlightHeight = menu.offsetHeight;
    providerButtons[0].click();
    if (Math.abs(menu.offsetHeight - inFlightHeight) > 1) throw Error('Provider resize jumped on reversal');
    await Promise.all(menu.getAnimations().map(animation => animation.finished));
    if (menu.offsetHeight !== gptHeight || set.model !== 'gpt-6-luna') throw Error('Provider resize did not settle');
  })()`);
  console.log('Provider UI passed');app.exit(0);
}).catch(e=>{console.error(e.stack?.split('\n').slice(0, 5).join('\n').slice(0, 600) || e.message);app.exit(1)});
