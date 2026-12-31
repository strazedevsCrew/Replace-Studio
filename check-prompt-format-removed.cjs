const { app, BrowserWindow } = require('electron');
const fs = require('fs');
const assert = require('assert');

const timeout = setTimeout(() => app.exit(2), 15000);

app.whenReady().then(async () => {
  const window = new BrowserWindow({ show: false, width: 900, height: 700 });
  const html = fs.readFileSync('index.html', 'utf8')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace('<link rel="stylesheet" href="typography.css">', '<style>' + fs.readFileSync('typography.css', 'utf8') + '</style>');
  await window.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
  const result = await window.webContents.executeJavaScript(`(() => {
    const input = document.getElementById('q');
    input.textContent = 'Text markieren';
    input.focus();
    const range = document.createRange();
    range.selectNodeContents(input);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    document.dispatchEvent(new Event('selectionchange'));
    return {
      selected: selection.toString(),
      toolbar: document.getElementById('prompt-format'),
      inputPresent: !!input
    };
  })()`);
  assert.equal(result.inputPresent, true);
  assert.equal(result.selected, 'Text markieren');
  assert.equal(result.toolbar, null);
  const renderer = fs.readFileSync('renderer.js', 'utf8');
  assert(!/prompt-format|formatRange|refreshPromptFormat|openPromptLink/.test(renderer));
  assert(!renderer.includes("event.target === promptInput && matchesMenuKey(event, 'Strg+K')"));
  console.log('Prompt-Auswahl funktioniert ohne schwebende Formatierungsleiste.');
  clearTimeout(timeout);
  app.quit();
}).catch(error => {
  console.error(error);
  app.exit(1);
});
