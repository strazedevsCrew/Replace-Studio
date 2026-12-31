const fs = require('fs');
const { app, BrowserWindow } = require('electron');
const source = fs.readFileSync('renderer.js', 'utf8');
const draw = source.slice(source.indexOf('function drawEd()'), source.indexOf('function lines()'));
const html = fs.readFileSync('index.html', 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
const timeout = setTimeout(() => app.exit(1), 15000);
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false, width: 1200, height: 800 });
  await win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
  const result = await win.webContents.executeJavaScript(`(async () => {
    const $ = s => document.querySelector(s), ta = $('#ta');
    const el = (tag, cls, text) => { const e = document.createElement(tag); if(cls)e.className=cls; if(text)e.textContent=text; return e; };
    const isEditorImage = p => /\\.(png|jpe?g|gif|webp|svg|bmp|ico|avif)$/i.test(p || '');
    const closeImageTabView = () => $('#editor-image-view')?.remove();
    const hideSuggestions = () => {}, stopEditorScroll = () => {}, syncCursorLine = () => {}, lines = () => {};
    const editorPaintCache = new Map();
    let active = 'test.svg';
    const files = { 'test.svg': 'data:image/svg+xml;base64,' + btoa('<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="800"><rect width="1600" height="800" fill="blue"/></svg>'), 'test.js': 'const n = 1;' };
    ${draw}
    drawEd();
    await new Promise(r => { const img = $('#editor-image-view img'); if(img.complete)r();else img.onload=r; });
    const image = $('#editor-image-view img').getBoundingClientRect(), area = $('#ed').getBoundingClientRect();
    if(Math.abs(image.x + image.width/2 - area.x - area.width/2)>1 || Math.abs(image.y + image.height/2 - area.y - area.height/2)>1 || image.width>area.width || image.height>area.height || Math.abs(image.width/image.height-2)>.01 || !ta.readOnly) throw Error('Image layout failed');
    drawEd(); if(!$('#editor-image-view img'))throw Error('Reopen failed');
    active = 'test.js'; drawEd();
    if($('#editor-image-view') || ta.readOnly || ta.value !== files[active] || ta.style.display === 'none')throw Error('Code restore failed');
    return { centered: true, contained: true, aspectRatio: true, reopen: true, codeRestored: true, imageWidth: image.width, imageHeight: image.height };
  })()`);
  console.log(JSON.stringify(result)); clearTimeout(timeout); app.quit();
}).catch(e => { console.error(e); app.exit(1); });
