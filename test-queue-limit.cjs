const assert = require('node:assert/strict');
const src = require('node:fs').readFileSync(__dirname + '/renderer.js', 'utf8');
const section = (start, end) => src.slice(src.indexOf(start), src.indexOf(end, src.indexOf(start)));
const code = section('function resetRemaining(', 'function limitResetText(')
  + section('const promptQueue =', 'function drawQueue()')
  + section('async function drainQueue()', 'async function runQueued(');
const noop = () => {};
const calls = [];
const target = { msgs: [] };
const context = {
  usage: { ok: true, primary: { used_percent: 5 } }, busy: false, chat: null,
  externalModel: () => false, setBusy: noop, saveChats: noop, drawQueue: noop,
  updateSendButton: noop, bubbleFor: () => ({}), cur: null,
  runQueued(job) {
    calls.push(job.user.t);
    if (calls.length <= 2) job.x.limit = true;
  }
};
const queue = require('node:vm').runInNewContext(code +
  '({promptQueue, drainQueue, resumeQueue, paused: () => queuePaused})', context);
const enqueue = t => queue.promptQueue.push({ chat: target, user: { t } });
(async () => {
  enqueue('A'); enqueue('B');
  await queue.drainQueue();
  enqueue('C');
  await queue.drainQueue();
  assert.deepEqual(calls, ['A']);
  context.usage.secondary = { used_percent: 100, resets_at: Date.now()/1000 + 500 };
  queue.resumeQueue();
  assert.equal(queue.paused(), true);
  context.usage.secondary.resets_at = 1;
  queue.resumeQueue();
  queue.resumeQueue();
  await new Promise(setImmediate);
  assert.deepEqual(calls, ['A', 'A']);
  queue.resumeQueue();
  await new Promise(setImmediate);
  assert.deepEqual(calls, ['A', 'A', 'A', 'B', 'C']);
  assert.equal(target.msgs.length, 6);
  context.usage.primary.used_percent = 100;
  enqueue('D');
  await queue.drainQueue();
  assert.equal(queue.paused(), true);
  assert.equal(calls.length, 5);
  console.log('Queue tests passed');
})().catch(error => { console.error(error); process.exitCode = 1; });
