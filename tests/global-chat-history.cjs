const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, '../renderer.js'), 'utf8');
const migration = source.slice(source.indexOf('const ckey ='), source.indexOf('function saveChats()'));
function fixture(entries, failWrite = false) {
  const storage = { ...entries };
  Object.defineProperties(storage, {
    getItem: { value: key => storage[key] ?? null },
    setItem: { value: (key, value) => { if (failWrite) throw Error('quota'); storage[key] = value; } },
    removeItem: { value: key => { delete storage[key]; } }
  });
  const context = vm.createContext({ localStorage: storage });
  vm.runInContext(migration, context);
  return { storage, run: () => JSON.parse(JSON.stringify(vm.runInContext('migrateChats()', context))) };
}
const a = { id: 'a', ts: 1, msgs: [{ r: 'u', t: 'first' }] };
const b = { id: 'b', ts: 2, msgs: [{ r: 'a', t: 'second' }] };
const f = fixture({ cn_chats_A: JSON.stringify([a]), cn_chats_B: JSON.stringify([b]), cn_chats_broken: '{', cn_sess_A: '{}' });
assert.deepEqual(f.run(), [b, a]);
assert.equal(f.storage.cn_chats_A, undefined);
assert.equal(f.storage.cn_chats_broken, '{');
assert.equal(f.storage.cn_sess_A, '{}');
assert.deepEqual(f.run(), [b, a]);
const edited = { ...a, title: 'edited' };
assert.deepEqual(fixture({ cn_chats_global: JSON.stringify([edited]), cn_chats_A: JSON.stringify([a]) }).run(), [edited]);
const full = fixture({ cn_chats_A: JSON.stringify([a]) }, true);
assert.deepEqual(full.run(), [a]);
assert.equal(full.storage.cn_chats_A, JSON.stringify([a]));
const switchRoot = source.slice(source.indexOf('async function loadRoot('), source.indexOf('let pickingDir'));
assert.match(switchRoot, /if \(chat\) saveChats\(\)/);
assert.match(switchRoot, /if \(!chat\) loadChats\(startNewChat\)/);
console.log('Global chat migration, deduplication, recovery and folder-switch checks passed.');
