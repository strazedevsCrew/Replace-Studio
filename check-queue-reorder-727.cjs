const { app, BrowserWindow } = require('electron');
const fs = require('node:fs');
app.setPath('userData', fs.mkdtempSync(require('node:path').join(app.getPath('temp'), 'queue727-')));
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false });
  const source = fs.readFileSync('renderer.js', 'utf8');
  const css = fs.readFileSync('index.html', 'utf8').match(/<style[^>]*>[\s\S]*?<\/style>/g).join('');
  await win.loadURL('data:text/html,' + encodeURIComponent(css + '<div id="ai"><div id="queue-panel"></div></div>'));
  console.log(await win.webContents.executeJavaScript(`
    const $ = s => document.querySelector(s), el = (tag, cls = '', text = '') => Object.assign(document.createElement(tag), {className: cls, textContent: text});
    const icon = () => el('span'), drawUpdate = () => {}, chat = {}, api = {};
    let options, choose; const menu = (button, title, items, selected, pick) => { options = items; choose = pick; };
    ${source.slice(source.indexOf('const promptQueue = []'), source.indexOf('function teamPrompt('))}
    const a = { chat, user: {t:'A'} }, b = { chat, user: {t:'B'} }, c = { chat, user: {t:'C'} };
    promptQueue.push(a,b,c); drawQueue();
    const rows = () => [...document.querySelectorAll('.queue-item')];
    const check = (ok, text) => { if (!ok) throw Error(text); };
    rows()[2].querySelector('.queue-summary').dispatchEvent(new DragEvent('dragstart', {dataTransfer: new DataTransfer()}));
    const rect = rows()[0].getBoundingClientRect();
    rows()[0].dispatchEvent(new DragEvent('dragover', {cancelable:true, clientY:rect.top + 1, dataTransfer:new DataTransfer()}));
    check(rows()[0].classList.contains('queue-drop-before'), 'drop marker');
    rows()[0].dispatchEvent(new DragEvent('drop', {cancelable:true, clientY:rect.top + 1, dataTransfer:new DataTransfer()}));
    check(promptQueue[0] === c, 'drag last to first');
    rows()[0].lastElementChild.click(); choose(options.find(i => i.id === 'down'));
    check(promptQueue[1] === c, 'menu down');
    rows()[2].lastElementChild.click(); choose(options.find(i => i.id === 'first'));
    check(promptQueue[0] === b, 'menu first');
    'PASS: Electron drag/drop, insertion marker and menu actions';
  `));
  app.quit();
}).catch(error => { console.error(error); app.exit(1); });
