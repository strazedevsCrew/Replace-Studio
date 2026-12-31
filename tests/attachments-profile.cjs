const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../main.js'), 'utf8');
const handlers = {};
const png = Buffer.from('89504e470d0a1a0a00000000', 'hex');
const written = new Map();
let selected = [], account = { type: 'chatgpt', email: 'test@example.com' }, claims = {};
const context = vm.createContext({
  Buffer, path, crypto: require('node:crypto'), win: {}, process: { env: {} }, os: { homedir: () => '/home/test' },
  app: { getPath: () => '/profile' }, nativeImage: { createFromBuffer: () => ({ isEmpty: () => true }) },
  dialog: { showOpenDialog: async () => ({ filePaths: selected, canceled: !selected.length }) },
  ipcMain: { handle: (name, fn) => { handlers[name] = fn; } },
  codexAccountRequest: async () => ({ account }),
  fs: { mkdir: async () => {}, stat: async file => ({ size: file.includes('huge') ? 11 * 1024 * 1024 : 12 }),
    writeFile: async (name, bytes) => written.set(name, bytes),
    readFile: async file => file.endsWith('auth.json') ? JSON.stringify({ tokens: { id_token: 'x.' + Buffer.from(JSON.stringify(claims)).toString('base64url') + '.x' } }) : file.endsWith('.png') ? png : Buffer.from('broken') }
});
vm.runInContext(source.slice(source.indexOf('const imageDir ='), source.indexOf("ipcMain.handle('image:read'")), context);
vm.runInContext(source.slice(source.indexOf("ipcMain.handle('codex:profile'"), source.indexOf('// Query the authenticated Codex app server')), context);
(async () => {
  selected = ['/pictures/test.png', '/docs/readme.txt', '/pictures/broken.avif', '/pictures/huge.png'];
  const result = await handlers['dlg:attachments']();
  assert.match(result[0].imageId, /^[a-f0-9]{32}\.png$/);
  assert.equal(result[1].path, selected[1]); assert.equal(result[1].imageId, undefined);
  assert.match(result[2].error, /Bildformat/); assert.match(result[3].error, /10 MB/);
  assert.equal(written.size, 1);
  selected = []; assert.equal((await handlers['dlg:attachments']()).length, 0);
  claims = { name: 'Test Person', email: account.email, picture: 'http://unsafe/image.png' };
  let profile = await handlers['codex:profile']();
  assert.equal(profile.name, 'Test Person'); assert.equal(profile.picture, null);
  assert.equal(profile.id_token, undefined);
  claims.email = 'other@example.com'; profile = await handlers['codex:profile'](); assert.equal(profile.name, '');
  account = { type: 'apiKey' }; assert.equal(await handlers['codex:profile'](), null);
  const renderer = fs.readFileSync(path.join(__dirname, '../renderer.js'), 'utf8');
  const draft = [], messages = [], pendingImages = [];
  const rendererContext = vm.createContext({
    api: { chooseAttachments: async () => result }, pendingImages, pendingAttach: Promise.resolve(),
    appendToDraft: text => draft.push(text), say: text => messages.push(text), errMsg: error => error.message,
    drawPendingImages() {}, $: () => ({ focus() {} })
  });
  vm.runInContext(renderer.slice(renderer.indexOf('async function pickContext('), renderer.indexOf('function composerAddMenu(')), rendererContext);
  await rendererContext.pickContext('files');
  assert.equal(pendingImages.length, 1); assert.equal(pendingImages[0], result[0].imageId);
  assert.deepEqual(draft, ['@`/docs/readme.txt`']); assert.equal(messages.length, 2);
  pendingImages.length = 15;
  await rendererContext.pickContext('files'); assert.equal(pendingImages.length, 15);
  console.log('PASS: mixed attachments, cancel, unsupported/oversized images, account identity and credential isolation');
})().catch(error => { console.error(error); process.exitCode = 1; });
