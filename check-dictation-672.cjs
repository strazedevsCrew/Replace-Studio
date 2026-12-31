const { test } = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const { PassThrough } = require('node:stream');

test('Windows fallback triggers only on local failure', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  let child;
  t.mock.method(require('node:child_process'), 'spawn', () => {
    child = Object.assign(new EventEmitter(), { stdin: new PassThrough(), stdout: new PassThrough() });
    return child;
  });
  const handlers = {}, events = [];
  const sender = Object.assign(new EventEmitter(), {
    mainFrame: {}, isDestroyed: () => false, send: (_, event) => events.push(event.type)
  });
  const event = { sender, senderFrame: sender.mainFrame };
  require('./dictation')({ handle: (name, fn) => handlers[name] = fn }, () => ({ webContents: sender }));
  function run(lines, ms, expected, automatic = true) {
    events.length = 0;
    assert.ok(handlers['voice:start'](event, automatic));
    for (const line of lines) child.stdout.write(line + '\n');
    t.mock.timers.tick(ms);
    assert.equal(events.includes('error'), expected);
    handlers['voice:stop'](event);
    child.emit('close', 0);
    assert.equal(events.at(-1), 'end');
  }
  run([], 6000, true);
  run(['ready', 'level 0'], 12000, true);
  run(['ready', 'level 1'], 15000, false);
  const speech = ['ready', ...Array(5).fill('level 20')];
  run(speech, 8000, true);
  run([...speech, 'partial Hallo'], 9000, false);
  run(['ready', 'retry', 'retry'], 0, true);
  run(['ready', 'retry', 'text Hallo', 'retry'], 0, false);
  run(['ready', 'retry', 'retry'], 15000, false, false);
});
