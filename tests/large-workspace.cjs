const { app, BrowserWindow } = require('electron');
const fs = require('node:fs');
const assert = require('node:assert/strict');
app.setPath('userData', fs.mkdtempSync(require('node:path').join(require('node:os').tmpdir(), 'workspace-')));
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false, webPreferences: { backgroundThrottling: false } });
  const source = fs.readFileSync('renderer.js', 'utf8');
  const part = (a,b) => source.slice(source.indexOf(a), source.indexOf(b,source.indexOf(a)));
  await win.loadFile('index.html');
  const result = await win.webContents.executeJavaScript(`(async () => {
    const $ = s => document.querySelector(s), root='test', prefs={gitDecorations:true};
    const el = (tag,c) => Object.assign(document.createElement(tag),{className:c});
    const pendingCreate=null, fileType=()=> 'js', busy=false;
    const drawNode=(n,d,box)=>{const row=el('div','row');row.dataset.path=row.textContent=n.name;box.append(row)};
    ${part('const treeNameOrder','function drawNode')}
    const tree=$('#tree'), msgs=$('#msgs'), promptInput=$('#q'), sendButton=$('#send'), mentionList=$('#mention-list');
    draw(Array.from({length:5003},(_,i)=>({name:i+'.js'})),0,tree);
    msgs.innerHTML='<div class="m a finished"><div class="answer">Long answer</div></div>'.repeat(1000);
    const api={preferencesGit:async()=>Array.from({length:2000},(_,i)=>'?? '+i+'.js').join('\\n')};
    ${part('let gitBusy = false','setInterval(() => refreshGit')}
    ${part('function updateSendButton','function setBusy')}
    ${part('let promptInputFrame','function drawMentions')}
    await refreshGit();
    promptInput.oninput=()=>schedulePromptInput();
    for(let i=0;i<30;i++){
      tree.scrollTop=i*5000;
      promptInput.textContent+='x';
      promptInput.dispatchEvent(new Event('input'));
      await new Promise(requestAnimationFrame);
    }
    return [tree.querySelectorAll('.git-untracked').length,tree.scrollTop>100000,
      promptInput.textContent.endsWith('x'.repeat(30)),sendButton.classList.contains('has-text'),
      getComputedStyle(msgs.firstChild).contentVisibility,tree.lastChild.childElementCount];
  })()`);
  assert.deepEqual(result,[2000,true,true,true,'auto',11]);
  console.log('PASS',result);
  app.quit();
});
