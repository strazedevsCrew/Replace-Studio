const { test } = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const { PassThrough } = require('node:stream');
const { createConnection } = require('../github-connection');
function fixture() {
  let authenticated = false, loginChild;
  const calls = [];
  const connection = createConnection({ findExecutable: () => 'gh', launch: (_exe, args) => {
    calls.push(args);
    const child = new EventEmitter();
    child.stdin = new PassThrough(); child.stdout = new PassThrough(); child.stderr = new PassThrough();
    child.kill = () => setImmediate(() => child.emit('close', 1));
    if (args[1] === 'login') { loginChild = child; }
    else setImmediate(() => {
      if (args[1] === 'status') child.stdout.write(JSON.stringify({ hosts: { 'github.com': authenticated ? [{ active: true, state: 'success', login: 'example', token: 'never-forward-this' }] : [] } }));
      child.emit('close', 0);
    });
    return child;
  } });
  return { connection, calls, child: () => loginChild, authenticate: () => { authenticated = true; loginChild.emit('close', 0); } };
}
const tick = () => new Promise(resolve => setImmediate(resolve));
test('missing CLI has actionable state', async () => {
  const connection = createConnection({ findExecutable: () => undefined });
  assert.equal((await connection.login()).phase, 'missing');
});
test('device flow handles split output, duplicate login, and never forwards tokens', async () => {
  const f = fixture();
  assert.equal((await f.connection.check()).phase, 'disconnected');
  await Promise.all([f.connection.login(), f.connection.login()]);
  assert.equal(f.calls.filter(a => a[1] === 'login').length, 1);
  f.child().stderr.write('One-time code: ABCD-');
  f.child().stderr.write('1234\n');
  assert.equal(f.connection.snapshot().code, 'ABCD-1234');
  f.authenticate(); await tick(); await tick();
  assert.equal(f.connection.snapshot().login, 'example');
  assert.equal(JSON.stringify(f.connection.snapshot()).includes('never-forward'), false);
  await f.connection.setupGit();
  assert.deepEqual(f.calls.at(-1), ['auth', 'setup-git', '--hostname', 'github.com']);
});
test('cancellation discards late output and closes the child', async () => {
  const f = fixture(); await f.connection.login();
  f.connection.cancel(); f.child().stderr.write('WXYZ-9876'); await tick();
  assert.equal(f.connection.snapshot().code, '');
  assert.equal(f.connection.snapshot().phase, 'disconnected');
});
test('failed login clears code and permits retry', async () => {
  const f = fixture(); await f.connection.login();
  f.child().stderr.write('ABCD-1234'); f.child().emit('close', 1);
  assert.equal(f.connection.snapshot().code, '');
  await f.connection.login(); assert.equal(f.connection.snapshot().phase, 'pending');
  f.connection.cancel();
});
