const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { createTokenReader } = require('./token-usage');
(async () => {
  const root = await fs.mkdtemp(path.join(__dirname, '.token-check-'));
  try {
    const dir = path.join(root, 'sessions', '2026', '10', '28');
    await fs.mkdir(dir, { recursive: true });
    await fs.mkdir(path.join(root, 'archived_sessions'));
    const log = (id, totals) => JSON.stringify({ type: 'session_meta', payload: { id } }) + '\n' + totals.map(total => JSON.stringify({ payload: { type: 'token_count', info: { total_token_usage: { total_tokens: total } } } })).join('\n') + '\n';
    await fs.writeFile(path.join(dir, 'one.jsonl'), log('one', [100, 150, 150]) + '{unfinished');
    await fs.writeFile(path.join(root, 'archived_sessions', 'copy.jsonl'), log('one', [150]));
    await fs.writeFile(path.join(dir, 'two.jsonl'), log('two', [30]));
    const read = createTokenReader();
    assert.equal((await read(root)).total, 180);
    assert.equal((await read(root)).sessions, 2);
    await fs.writeFile(path.join(dir, 'two.jsonl'), log('two', [60]));
    assert.equal((await read(root)).total, 210);
    assert.equal((await read(path.join(root, 'missing'))).total, null);
    console.log('Token aggregation checks passed.');
  } finally { await fs.rm(root, { recursive: true, force: true }); }
})().catch(error => { console.error(error); process.exitCode = 1; });
