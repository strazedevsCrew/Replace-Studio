const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const src = fs.readFileSync('renderer.js', 'utf8');
const section = (start, end) => src.slice(src.indexOf(start), src.indexOf(end, src.indexOf(start)));
const noop = () => {};
const context = {
  set: { model: 'gpt-6-luna' }, prefs: { projectInstructions: {} },
  showActivity: noop, updateDurationLabel: noop, saveChats: noop, setBusy: noop,
  clearActivity: noop, render: noop, drawChanges: noop, syncLimitActions: noop,
  reloadOpen: async () => {}, refreshUsage: async () => {}, flush: noop, setInterval: noop, promptMarkdown: user => user.t,
  api: { notify: noop, miniOutput: noop, codexRun: request => { context.request = request; return {code:0,out:'ok'}; } }
};
vm.runInNewContext(section('const LIMITEXPRESS =', 'function setPill') +
  section('async function runQueued(', "$('#send').onclick"), context);

async function check(model, express, effort, expected) {
  const user = { t: 'Hallo' };
  context.request = null;
  await context.runQueued({ model, express, effort, mode: 'workspace-write', user,
    chat: { msgs: [user] }, x: {}, b: { setActivityOpen: noop, a: { classList: { remove: noop, toggle: noop, add: noop } } } });
  const req = context.request;
  assert.equal(req.model, model);
  assert.equal(req.providerModel, expected);
  assert.equal(req.effort, effort);
  assert.equal(req.prompt.startsWith('Nur lesen.'), express);
}
(async () => {
  for (const provider of ['claude-code', 'copilot']) {
    await check(provider, false, 'medium', undefined);
    for (const [level, alias] of Object.entries({low:'haiku', medium:'sonnet', high:'opus'}))
      await check(provider, true, level, provider === 'copilot' ? 'auto' : alias);
  }
  console.log('Queued provider routing passed');
})();
