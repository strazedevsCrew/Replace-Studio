const {app, BrowserWindow} = require('electron');
const fs = require('fs');
const timeout = setTimeout(() => app.exit(1), 20000);
app.whenReady().then(async () => {
  const win = new BrowserWindow({show:false, width:1250, height:800, webPreferences:{sandbox:true}});
  await win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')));
  const source = fs.readFileSync('renderer.js','utf8');
  const setup = `const $ = s => document.querySelector(s), ta = $('#ta'), codeLines = $('#code-lines'), errorLines = $('#error-lines');
    let active = 'package-lock.json'; const lineH = () => parseFloat(getComputedStyle(ta).lineHeight) || 21;
    function syncCursorWord() {};
    ta.value = ${JSON.stringify(fs.readFileSync('package-lock.json','utf8'))};
    $('#empty').hidden = true; codeLines.textContent = ta.value;
    $('#minimap-code').textContent = ta.value;
    $('#ln').replaceChildren(...ta.value.split('\\n').map((_,i) => {const row = document.createElement('div'); row.textContent = i+1; return row;}));`;
  const helpers = source.slice(source.indexOf('let cursorLineSource'),source.indexOf('let cursorWordPaint')) +
    source.slice(source.indexOf('let cursorVisualRow'),source.indexOf('// Only horizontal')) +
    source.slice(source.indexOf('function minimapMetrics()'),source.indexOf("const minimap = $('#code-minimap')"));
  console.log(await win.webContents.executeJavaScript(`(async () => {${setup}\n${helpers}
    syncEditorScroll();
    const start = performance.now();
    for (let i=0;i<120;i++) {
      ta.scrollTop = i * 40; syncEditorScroll(true);
      if (getComputedStyle(codeLines).transform.includes('NaN')) throw Error('Invalid transform');
      if (Math.abs($('#ln').scrollTop - ta.scrollTop) > 1) throw Error('Gutter drift');
    }
    const duration = performance.now()-start;
    for (const mode of ['', 'hide-minimap', 'hide-minimap hide-line-numbers']) {
      document.body.className = mode;
      const style = getComputedStyle($('#code-view'));
      if (style.maskImage !== 'none') throw Error('Expensive code mask remains');
      if (mode.includes('hide-minimap') && style.right !== '0px') throw Error('Hidden minimap leaves gap');
    }
    return JSON.stringify({events:120,durationMs:Math.round(duration),scrollTop:ta.scrollTop,alignment:'passed',layouts:'passed'});
  })()`));
  clearTimeout(timeout); app.quit();
}).catch(error => {console.error(error); app.exit(1);});
