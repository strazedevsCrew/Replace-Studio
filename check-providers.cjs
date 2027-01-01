const assert = require('node:assert/strict');
const {EventEmitter} = require('node:events');
const {PassThrough} = require('node:stream');
const test = require('node:test');
test('speech lifecycle', async () => {
  const owner = new EventEmitter();
  let active;
  const speech = require('./speech-framework')({
    ok(session) { active = session; session.cancel = () => session.finish(); return true; },
    refused: async () => false,
    broken() { throw Error('failed'); }
  });
  assert.equal(await speech.start('refused', owner), false);
  assert.throws(() => speech.start('broken', owner));
  assert.equal(speech.start('ok', owner), true);
  assert.equal(speech.start('ok', owner), false);
  speech.stop({});
  assert(speech.busy);
  owner.emit('destroyed');
  assert(!speech.busy);
  assert.equal(owner.listenerCount('did-start-navigation'), 0);
  assert(!active.running);
});
test('Claude CLI transport', async t => {
  t.mock.method(require('node:fs'), 'existsSync', () => true);
  const spawn = t.mock.method(require('node:child_process'), 'spawn', () =>
    Object.assign(new EventEmitter(), {stdin:new PassThrough(), stdout:new PassThrough(), stderr:new PassThrough()}));
  const {child, result} = require('./claude')('.', 'test prompt', {saveChats:false});
  assert.equal(child.stdin.read().toString(), 'test prompt');
  const args = spawn.mock.calls[0].arguments[1];
  assert(args.includes('--no-session-persistence'));
  assert.equal(args[args.indexOf('--tools')+1], 'Read,Glob,Grep');
  assert(args.includes('stream-json'));
  child.stdout.write(JSON.stringify({type:'rate_limit_event',rate_limit_info:{rateLimitType:'five_hour', utilization:0.25, resetsAt:1900000000}})+'\n');
  child.stdout.write(JSON.stringify({type:'result',result:'answer'}));

  child.emit('close', 0);
  assert.deepEqual((await result).limits,[{window_minutes:300,used_percent:25,resets_at:1900000000}]);
  assert.equal((await result).out, 'answer');
});
