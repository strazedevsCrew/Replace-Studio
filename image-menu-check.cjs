const fs = require('fs'), vm = require('vm'), assert = require('assert/strict');
const source = fs.readFileSync('main.js', 'utf8');
let handler, copied, result = { canceled: true }, prompts = 0;
vm.runInNewContext(source.slice(source.indexOf("ipcMain.handle('image:download'"), source.indexOf('function run(args')), {
  ipcMain: { handle: (_, fn) => handler = fn }, imagePath: id => { if (id !== 'valid.png') throw Error('invalid'); return '/images/' + id; },
  dialog: { showSaveDialog: async () => { prompts++; return result; } }, BrowserWindow: { fromWebContents: () => 'parent' },
  path: require('path'), app: { getPath: () => '/downloads' }, fs: { copyFile: async (...args) => copied = args }
});
(async () => {
  assert.equal(await handler({ sender: {} }, 'valid.png'), false); assert.equal(copied, undefined);
  result = { canceled: false, filePath: '/saved/Bild.png' };
  assert.equal(await handler({ sender: {} }, 'valid.png'), true); assert.deepEqual(copied, ['/images/valid.png', '/saved/Bild.png']);
  await assert.rejects(() => handler({ sender: {} }, '../bad')); assert.equal(prompts, 2);
  const renderer = fs.readFileSync('renderer.js', 'utf8');
  for (const label of ['Bild in neuem Tab öffnen', 'Zum Chat hinzufügen', 'Bild kopieren', 'Kopie herunterladen']) assert(renderer.includes(label));
  for (const file of ['renderer.js', 'preload.js', 'main.js', 'index.html', 'release-notes.json']) assert(!fs.readFileSync(file, 'utf8').includes('\ufffd'), file);
  console.log('Image download: save, cancel and invalid ID passed; menu labels and UTF-8 passed.');
})().catch(error => { console.error(error); process.exitCode = 1; });
