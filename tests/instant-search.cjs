const assert = require('node:assert/strict');
const vm = require('node:vm');
const source = name => require('node:fs').readFileSync(require.resolve('../' + name), 'utf8');
const renderer = source('renderer.js');
const input = { value: 'test' };
let calls = 0;
vm.runInNewContext(renderer.slice(renderer.indexOf('let searchSerial ='), renderer.indexOf('function appendHighlighted')), {
  $: () => input, doSearch: () => calls++
});
input.oninput();
assert.equal(calls, 1);
let search, active = 0, peak = 0;
const main = source('main.js');
vm.runInNewContext(main.slice(main.indexOf('const pendingSearches'), main.indexOf('let backup =', main.indexOf('const pendingSearches'))), {
  ipcMain: { handle: (_, fn) => search = fn }, path: require('node:path'),
  safe: p => p, preferences: {get: () => ({excluded:'9'})}, editorEncoding: () => 'utf8',
  fs: {
    readdir: async () => Array.from({length: 12}, (_, i) => ({
      name: String(i), isDirectory: () => false, isFile: () => true
    })),
    stat: async () => ({size: 10}),
    readFile: async p => {
      peak = Math.max(peak, ++active);
      await new Promise(resolve => setImmediate(resolve));
      active--;
      return Buffer.from(p === '2' ? '\0test' : 'abc\nTest test');
    }
  }
});
(async () => {
  const event = {sender:{}};
  const run = q => search(event, '.', q, false, true);
  const stale = run('abc');
  const hits = await run('test');
  assert.equal((await stale).length, 0);
  assert.equal(hits.length, 20);
  assert.equal(hits[4].path, '3');
  assert.equal(hits[1].column, 5);
  assert.equal(hits[1].line, 2);
  assert.equal(peak, 8);
  console.log('Instant search OK');
})();
