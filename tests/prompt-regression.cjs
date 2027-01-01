const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { spawn } = require('node:child_process');
const { EventEmitter } = require('node:events');
const main = fs.readFileSync('main.js', 'utf8');
const renderer = fs.readFileSync('renderer.js', 'utf8');
const runSource = main.slice(main.indexOf('function run(args,'), main.indexOf("ipcMain.handle('codex:check'"));
const queueSource = renderer.slice(renderer.indexOf('async function drainQueue()'), renderer.indexOf('async function runQueued('));

async function test() {
  const context = vm.createContext({ proc: null, preparingUpdate: false, installingUpdate: false, setTimeout, clearTimeout, os: require('node:os'), process, killTree: p => p.kill?.(),
    spawn: () => spawn(process.execPath, ['-e', 'process.stdin.destroy(); process.exit(1)']) });
  vm.runInContext(runSource, context);
  // A real child closes its pipe while a large prompt is still being written.
  const failed = await context.run([], { input: 'x'.repeat(8 * 1024 * 1024) });
  assert.equal(failed.code, 1);
  assert.equal(context.proc, null);

  const terminalChild = new EventEmitter();
  terminalChild.stdin = new EventEmitter(); terminalChild.stdin.end = () => {};
  terminalChild.stdout = new EventEmitter(); terminalChild.stderr = new EventEmitter();
  context.spawn = () => terminalChild;
  const terminalRun = context.run([], { jsonEvents: true });
  terminalChild.stdout.emit('data', Buffer.from('{"type":"item.completed","item":{"type":"agent_message","text":"Fertig"}}\n{"type":"turn.completed"}\n'));
  assert.equal((await terminalRun).out, 'Fertig');
  assert.equal(context.proc, null);

  const children = [];
  context.spawn = () => {
    const p = new EventEmitter();
    p.stdin = new EventEmitter(); p.stdin.end = () => {};
    p.stdout = new EventEmitter(); p.stderr = new EventEmitter();
    children.push(p); return p;
  };
  const first = context.run([], {});
  children[0].emit('error', Object.assign(new Error('missing'), { code: 'ENOENT' }));
  assert.equal((await first).err, 'NOT_FOUND');
  const second = context.run([], { sender: { isDestroyed: () => true } });
  children[0].emit('close', -1); // Late close must not clear the new process lock.
  assert.equal(context.proc, children[1]);
  assert.equal((await context.run([], {})).code, -1);
  children[1].stderr.emit('data', Buffer.from('diagnostic'));
  children[1].emit('close', 0); await second;
  assert.equal(context.proc, null);

  const noop = () => {};
  const node = { classList: { add: noop, remove: noop }, append: noop, scrollTo: noop };
  const chat = { msgs: [] };
  let active = 0, peak = 0, completed = 0, failSetup = true;
  const q = vm.createContext({ prefs: { reduceMotion: true }, CLAUDE: Symbol(), quotaBlocked: () => false, queuePaused: false, drainingQueue: false, cur: null, chat, promptQueue: [],
    setBusy: b => { q.busy = b; }, $: () => node, syncChatHome: noop,
    bubbleFor: x => { if (failSetup) { failSetup = false; throw Error('bubble setup failure'); } return { x, a: node }; },
    userBubble: () => node, matchMedia: () => ({ matches: true }), saveChats: noop, drawQueue: noop, updateSendButton: noop,
    clearActivity: noop, updateDurationLabel: noop, render: noop, errMsg: String,
    api: { miniOutput: noop, notify: () => Promise.resolve() },
    runQueued: async () => { peak = Math.max(peak, ++active); await new Promise(r => setImmediate(r)); active--; if (++completed === 2) throw Error('run failure'); }
  });
  vm.runInContext(queueSource, q);
  for (let i = 0; i < 30; i++) q.promptQueue.push({ chat, user: { t: String(i) } });
  const draining = q.drainQueue();
  await q.drainQueue();
  await draining;
  assert.equal(completed, 29);
  assert.equal(peak, 1);
  assert.equal(q.drainingQueue, false);
  assert.equal(q.busy, false);
  assert.equal(q.promptQueue.length, 0);
  q.promptQueue.push({ chat, user: { t: 'after failure' } });
  await q.drainQueue(); assert.equal(completed, 30);
  console.log('PASS: closed stdin, process-lock race, destroyed sender, 30 queued prompts, setup/run failures and recovery');
}
test().catch(e => { console.error(e); process.exitCode = 1; });
