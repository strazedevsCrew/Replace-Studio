const { app, BrowserWindow } = require('electron');
const fs = require('node:fs');
const assert = require('node:assert/strict');
app.setPath('userData', fs.mkdtempSync(require('node:path').join(require('node:os').tmpdir(), 'icons670-')));
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false });
  const source = fs.readFileSync('renderer.js', 'utf8');
  await win.loadFile('index.html');
  const result = await win.webContents.executeJavaScript(`(async () => {
    ${source.match(/^const el = .*$/m)[0]}
    ${source.slice(source.indexOf('function appendInlineLink'), source.indexOf('function showActivity('))}
    const box = el('div','answer');
    document.body.append(box);
    render(box, '✅ Fertig\\n[Repo](https://github.com/example/project)\\nTests bestanden\\nTests nicht bestanden\\n\x60✅ GitHub\x60\\n\x60\x60\x60js\\n✅ GitHub\\n\x60\x60\x60');
    const images = [...box.querySelectorAll('img')];
    await Promise.all(images.map(i => i.decode()));
    return [images.map(i => i.getAttribute('src')), box.querySelector('code').textContent, box.querySelector('pre').textContent,
      ...['git push','node --check app.js','npm run build'].map(command => chatIcons.activity({item:{command}}))];
  })()`);
  assert.deepEqual(result, [['icons-chat/haken.png','icons-chat/github.png','icons-chat/haken.png'],'✅ GitHub','✅ GitHub','github','protokoll','rakete']);
  await win.loadFile('mini.html');
  assert.equal(await win.webContents.executeJavaScript(`(() => {
    const node = document.createElement('div');
    miniAnswer(node, 'GitHub ✅ ' + String.fromCharCode(96) + '✅' + String.fromCharCode(96));
    return node.querySelectorAll('img').length;
  })()`), 2);
  win.destroy();
  app.quit();
}).catch(error => { console.error(error); app.exit(1); });
