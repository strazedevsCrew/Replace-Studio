const { app, BrowserWindow } = require('electron');
const fs = require('node:fs');
app.setPath('userData', require('node:path').join(__dirname, '.diagnostic-464'));
app.setPath('crashDumps', require('node:path').join(__dirname, '.diagnostic-464/crashes'));
const timer = setTimeout(() => app.exit(2), 25000);
app.whenReady().then(async () => {
  const w = new BrowserWindow({ show: false, width: 1000, height: 800, webPreferences: { contextIsolation: true } });
  let html = fs.readFileSync('index.html', 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  html = html.replace('<link rel="stylesheet" href="updates.css">', '<style>' + fs.readFileSync('updates.css', 'utf8') + '</style>');
  await w.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
  const source = fs.readFileSync('renderer.js', 'utf8');
  const slice = (a, b) => source.slice(source.indexOf(a), source.indexOf(b, source.indexOf(a)));
  await w.webContents.executeJavaScript(`
    window.$=s=>document.querySelector(s);let prefs={autoUpdates:true};let busy=false,drainingQueue=false,sending=false,promptQueue=[];
    ${slice('let update = { status:', 'let receivedUpdateEvent')}
    window.drawTest=s=>{update=s;drawUpdate()};document.querySelectorAll('*').forEach(e=>e.style.animation='none');$('#upmodal').hidden=false;
  `);
  for (const width of [1000, 360]) {
    w.setSize(width, 800); let first;
    for (const status of ['idle', 'checking', 'current', 'available', 'downloading', 'ready', 'error', 'installing']) {
      const rect = await w.webContents.executeJavaScript(`(()=>{
        drawTest(${JSON.stringify({ status, version: '2.0.464', latest: '2.0.465', percent: 42 })});
        const c=$('#upcard'),r=c.getBoundingClientRect(),style=getComputedStyle(c);
        if(r.left<0||r.right>innerWidth+1||c.scrollWidth>c.clientWidth+1)throw Error('Overflow');
        if(style.backgroundColor!=='rgb(32, 32, 32)')throw Error('Card color '+style.backgroundColor);
        if(getComputedStyle($('#upbtn')).backgroundColor!=='rgb(255, 255, 255)')throw Error('Button color');
        return [r.x,r.y,r.width,r.height];
      })()`);
      if (first && JSON.stringify(first) !== JSON.stringify(rect)) throw Error('Card moved: ' + status + ' ' + JSON.stringify({ first, rect }));
      first = rect;
      if (width === 1000 && status === 'checking') fs.writeFileSync('ui-update-464.png', (await w.webContents.capturePage()).toPNG());
    }
  }
  w.setSize(1000, 800);
  await w.webContents.executeJavaScript(`
    $('#upmodal').hidden=true;
    const el=(tag,cls='',text='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n};
    const icon=()=>el('span','','▣');let root=null;const updateTreeSelection=()=>{};
    ${slice('function drawTree()', 'function updateTreeSelection()')}
    drawTree();
    let codexOK=true,loggedIn=true;const api={};
    ${slice('let accountProfile = null;', 'async function checkCodex()')}
    accountProfile={name:'Test Person',email:'test@example.com'};drawAccount();
    if($('#account-avatar').textContent!=='TP')throw Error('Avatar initials');
    const r=$('#account-avatar').getBoundingClientRect();if(r.bottom<innerHeight-45)throw Error('Avatar not at bottom');
    if(!$('.project-empty button'))throw Error('Open folder action');
  `);
  fs.writeFileSync('ui-workspace-464.png', (await w.webContents.capturePage()).toPNG());
  console.log('PASS: stable card bounds across eight states at desktop/mobile, gray card/white button, bottom avatar and folder action');
  clearTimeout(timer); app.quit();
}).catch(error => { console.error(error); app.exit(1); });
