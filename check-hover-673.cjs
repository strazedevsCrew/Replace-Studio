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
  const {root} = await cmd('DOM.getDocument');
  const selectors = ['#voice-input','#send','#upopen','#window-close','#chat-account','#codex-limit','#composer-add','#nf','#account-avatar','#pmo','#pe','#tf','.title-logo','.title-menu'];
  await js(`window.controls = ${JSON.stringify(selectors)}.map(s => document.querySelector(s));
    document.querySelector('#send').disabled = false;
    window.sample = () => controls.map(b => {
      const r = b.getBoundingClientRect();
      const icon = b.querySelector(':scope > :is(svg,img,.ic,.codex-limit-ring)');
      return {box:[r.x,r.y,r.width,r.height], zoom:icon ? getComputedStyle(icon).scale : null};
    }); true`);
  const ids = await Promise.all(selectors.map(async selector =>
    (await cmd('DOM.querySelector',{nodeId:root.nodeId,selector})).nodeId));
  const hover = on => Promise.all(ids.map(nodeId =>
    cmd('CSS.forcePseudoState',{nodeId,forcedPseudoClasses:on ? ['hover'] : []})));
  const settle = () => js('sample(); document.getAnimations().filter(a => a.transitionProperty === "scale").forEach(a => a.finish()); sample()');
  const start = await js('sample()');
  await hover(true);
  const mid = await js(`sample(); document.getAnimations().filter(a => a.transitionProperty === 'scale').forEach(a => {
    a.pause(); a.currentTime = 90;
  }); sample()`);
  await hover(false);
  assert.deepEqual(await settle(), start);
  await hover(true);
  const end = await settle();
  end.forEach(({box,zoom}, i) => {
    assert.deepEqual(box,start[i].box,selectors[i]);
    assert.deepEqual(mid[i].box,box,selectors[i]);
    if (i < 6) assert.ok(zoom,selectors[i]);
    if (zoom && box[2] && !selectors[i].startsWith('.')) {
      assert.equal(+zoom,1.06,selectors[i]);
      assert.ok(+mid[i].zoom > 1 && +mid[i].zoom < 1.06,selectors[i]);
    }
  });
  await hover(false);
  assert.deepEqual(await settle(), start);
  await js("document.body.classList.add('pref-reduceMotion')");
  await hover(true);
  assert.deepEqual(await settle(),start);
  console.log('PASS',selectors.length,'controls');
  app.quit();
}).catch(e => { console.error(e); app.exit(1); });
