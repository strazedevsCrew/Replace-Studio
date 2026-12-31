const {app, BrowserWindow} = require('electron');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
app.setPath('userData', fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'hover673-')));
app.whenReady().then(async () => {
  const win = new BrowserWindow({show:false, width:1440, height:900, webPreferences:{backgroundThrottling:false}});
  await win.loadFile('index.html');
  const wc = win.webContents, d = wc.debugger;
  d.attach('1.3');
  const cmd = (name, args) => d.sendCommand(name, args);
  const js = code => wc.executeJavaScript(code);
  await cmd('DOM.enable');
  await cmd('CSS.enable');
  assert.ok(await js(`!document.querySelector('.ah #chat-account') &&
    document.querySelector('#chat-actions #chat-account') !== null &&
    getComputedStyle(document.querySelector('.title-logo')).pointerEvents === 'none'`));
  await js(`for(const [id,cls] of [['account-menu','account-menu-item'],['composer-add-menu','add-item']]){
    const panel=document.createElement('div');
    panel.id=id;
    panel.className=id==='account-menu'?'account-menu':'menu add-menu';
    panel.innerHTML='<button class="'+cls+'"><span class="ic">+</span>Test</button>';
    document.body.prepend(panel);
  }`);
  const {root}=await cmd('DOM.getDocument');
  for(const selector of ['#account-menu button','#composer-add-menu button']){
    const {nodeId}=await cmd('DOM.querySelector',{nodeId:root.nodeId,selector});
    for(const [states,scale] of [[['hover'],1.06],[['hover','active'],.92],[[],1]]){
      await cmd('CSS.forcePseudoState',{nodeId,forcedPseudoClasses:states});
      const actual=await js(`(()=>{
        const icon=document.querySelector('${selector} .ic');
        icon.getAnimations().forEach(a=>a.finish());
        return getComputedStyle(icon).scale;
      })()`);
      assert.equal(actual==='none'?1:Number(actual),scale,selector);
    }
  }
  console.log('PASS menu hover, press, release, logo and account placement');
  app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
