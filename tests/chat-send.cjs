const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('renderer.js', 'utf8');
const reset = source.slice(source.indexOf('function setPrompt('), source.indexOf('function appendPrompt('));
const send = source.slice(source.indexOf('async function send()'), source.indexOf('async function drainQueue()'));
const noop = () => {};
let draft = 'Hallo Codex', started = 0;
const context = vm.createContext({
  CLAUDE: 'claude-code', COPILOT: 'github-copilot',
  dictation: null, queuePaused: false, providerExpress: () => false, externalModel: () => false,
  api: { preferencesConfirm: async () => false },
  sending: false, requestingUpdate: false, update: {}, busy: false, drainingQueue: false,
  pendingAttach: Promise.resolve(), pendingImages: [], root: 'project', active: null,
  prefs: { reduceMotion: true }, planMode: false, set: { mode: 'read-only', model: 'test' },
  chat: { msgs: [] }, promptQueue: [], goalDraft: '',
  promptInput: { replaceChildren: () => { draft = ''; }, set textContent(value) { draft = value; } },
  hideMentions: noop, drawUpdate: noop, drawGoal: noop, drawPendingImages: noop, updateSendButton: noop,
  readPromptParts: () => [{ text: draft }], promptText: parts => parts.map(p => p.text).join(''),
  $: () => ({ getBoundingClientRect: () => ({ height: 100 }) }),
  selectedEffort: () => ({ id: 'medium' }),
  drainQueue: async () => { started++; }, say: text => { throw Error(text); }, errMsg: String
});
vm.runInContext(reset + '\n' + send, context);
(async () => {
  await context.send();
  assert.equal(started, 1);
  assert.equal(context.promptQueue[0].user.t, 'Hallo Codex');
  assert.equal(draft, '');
  assert.equal(context.sending, false);
  draft = 'Zweite Nachricht';
  await context.send();
  assert.equal(started, 2);
  assert.equal(context.promptQueue[1].user.t, 'Zweite Nachricht');
  draft = '/team Aufgabe';
  await context.send();
  assert.equal(started, 2);
  context.api.preferencesConfirm = async () => true;
  await context.send();
  assert.equal(context.promptQueue[2].user.team, true);
  const handoff = vm.runInContext('(async (api,user,x) => {' +
    source.slice(source.indexOf('function teamPrompt('), source.indexOf('async function send()')) +
    'const prompt="Aufgabe",model="gpt",CLAUDE="claude-code",jobRoot="project",mode="workspace-write",b={},showActivity=()=>{},fail=t=>t; let effort,providerModel,fast,r;' +
    source.slice(source.indexOf('    let input = prompt;', source.indexOf('async function runQueued')), source.indexOf('    if (model === COPILOT && set.model === model)')) +
    'return r;})', context);
  for (const review of [{code:0,out:'Hinweis'}, {code:1,err:'Fehler'}, {cancelled:true}]) {
    const calls = [];
    await handoff({codexRun: async o => {calls.push(o); return review;}}, context.promptQueue[2].user, {});
    assert.equal(calls[0].model, 'claude-code');
    assert.equal(calls[0].mode, 'read-only');
    assert.equal(calls.length, review.code === 0 ? 2 : 1);
    if (calls[1]) {
      assert.equal(calls[1].model, 'gpt');
      assert.equal(calls[1].mode, 'workspace-write');
      assert.match(calls[1].prompt, /Hinweis.*Aufgabe/s);
    }
  }
  context.setPrompt('Wiederhergestellter Entwurf');
  assert.equal(draft, 'Wiederhergestellter Entwurf');
  console.log('PASS: send starts queued task, clears draft, accepts follow-up and restores draft');
})().catch(error => { console.error(error); process.exitCode = 1; });
