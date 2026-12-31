const assert = require('node:assert/strict');
const { projectChat } = require('../collaboration-main');
(async () => {
  const rooms = [], comments = [];
  let creates = 0;
  const request = async (url, options) => {
    assert.match(url, /^https:\/\/api.github.com\/repos\/team\/project\//);
    const body = options.body && JSON.parse(options.body);
    let value;
    if (url.includes('/comments')) {
      if (options.method === 'POST') comments.push({ id: comments.length + 1, user: { login: options.headers.Authorization.endsWith('alice') ? 'alice' : 'bob' }, body: body.body, created_at: '2026-10-31T12:00:00Z' });
      value = comments;
    } else if (options.method === 'POST') {
      creates++; value = { number: 7, html_url: 'https://github.com/team/project/issues/7', body: body.body }; rooms.push(value);
    } else value = rooms;
    return { ok: true, json: async () => value };
  };
  const a = { url: 'https://github.com/team/project.git', token: 'alice' };
  const b = { url: 'https://github.com/team/project', token: 'bob' };
  await projectChat({ ...a, mode: 'join' }, request);
  await projectChat({ ...b, mode: 'join' }, request);
  assert.equal(creates, 1);
  await projectChat({ ...a, mode: 'send', message: '<script>hello</script>' }, request);
  await projectChat({ ...b, mode: 'send', message: 'Antwort' }, request);
  const result = await projectChat({ ...a, mode: 'read' }, request);
  assert.deepEqual(result.messages.map(m => m.author), ['alice', 'bob']);
  assert.equal(result.messages[0].text, '<script>hello</script>');
  await assert.rejects(projectChat({ ...a, mode: 'send', message: ' ' }, request));
  await assert.rejects(projectChat({ ...a, url: 'https://evil.test/team/project' }, request));
  await assert.rejects(projectChat(a, async () => ({ ok: false, status: 401 })), /401/);
  console.log('PASS: two accounts share one room and history, text preserved, empty send/URL/auth guards');
})().catch(error => { console.error(error); process.exitCode = 1; });
