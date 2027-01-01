const { spawn, execFile } = require('node:child_process');
const rpc = require('vscode-jsonrpc/node');
const path = require('node:path');
const modules = path.join(__dirname.replace(/app\.asar$/, 'app.asar.unpacked'), 'node_modules');
const binary = '@github/copilot-win32-x64/copilot.exe';
// Electron Builder nests platform packages under their parent dependency.
const exe = [modules, path.join(modules, '@github/copilot/node_modules')]
  .map(dir => path.join(dir, binary)).find(file => require('node:fs').existsSync(file));
const options = { windowsHide: true, cwd: require('node:os').homedir() };

function limits(rows) {
  return Object.entries(rows || {}).flatMap(([key, row]) => {
    if (key === 'completions' || !row || row.entitlementRequests < 0 ||
        !Number.isFinite(row.remainingPercentage)) return [];
    return [{ label: ({chat:'Chat', premium_interactions:'Premium-Anfragen', ai_credits:'KI-Credits'})[key] || key,
      used_percent: 100 - row.remainingPercentage, resets_at: Date.parse(row.resetDate) / 1000 || null }];
  });
}

async function account() {
  if (!exe) throw new Error('Copilot CLI fehlt');
  const child = spawn(exe, ['--headless', '--stdio', '--no-auto-update'], {
    ...options, stdio: ['pipe', 'pipe', 'ignore'], timeout: 18000
  });
  const conn = rpc.createMessageConnection(new rpc.StreamMessageReader(child.stdout),
    new rpc.StreamMessageWriter(child.stdin));
  child.on('error', () => conn.dispose());
  child.on('close', () => conn.dispose());
  conn.listen();
  try {
    const auth = await conn.sendRequest('auth.getStatus', {});
    if (!auth.isAuthenticated) return { status: 'Bei GitHub anmelden', limits: [] };
    const cancellation = new rpc.CancellationTokenSource();
    const timer = setTimeout(() => cancellation.cancel(), 3000);
    const quota = await Promise.race([
      conn.sendRequest('account.getQuota', {}, cancellation.token).catch(() => null),
      new Promise(resolve => cancellation.token.onCancellationRequested(() => resolve(null)))
    ]).finally(() => { clearTimeout(timer); cancellation.dispose(); });
    return { status: 'Angemeldet · Limits aktualisieren', limits: limits(quota?.quotaSnapshots) };
  } finally { conn.dispose(); child.kill(); }
}

let pending;
exports.auth = login => {
  if (!exe) return { status: 'Copilot CLI fehlt', limits: [] };
  if (pending) return pending;
  if (!login) return account();
  pending = (async () => {
    await new Promise(resolve => {
      execFile(exe, ['login', '--web-flow'], { ...options, timeout: 120000 }, resolve);
    });
    const updated = await account();
    return updated.status.startsWith('Angemeldet') ? updated :
      { ...updated, status: 'GitHub-Anmeldung erneut versuchen' };
  })().finally(() => { pending = null; });
  return pending;
};

exports.run = (root, prompt, prefs, images, model, effort) => {
  if (!exe) return { result: { code: 1, err: 'Copilot CLI fehlt.' } };
  if (images.length) return { result: { code: 1, err: 'Copilot unterstützt hier nur Text.' } };
  const routing = model === 'auto' && ['low', 'medium', 'high'].includes(effort)
    ? ['--model', 'auto', '--reasoning-effort', effort] : [];
  const child = spawn(exe, [...routing, '--silent', '--stream', 'off', '--disable-builtin-mcps',
    '--available-tools=view,grep,glob', '--allow-tool=read', '--sync-session=off', '--prompt', 'Beantworte die Anfrage aus der Standardeingabe.'],
    { ...options, cwd: root, timeout: Math.max(0, Math.min(1440, Number(prefs.maxDuration) || 0)) * 60000 });
  const result = new Promise(resolve => {
    let out = '', err = '';
    child.stdout.setEncoding('utf8').on('data', chunk => out += chunk);
    child.stderr.setEncoding('utf8').on('data', chunk => err = (err + chunk).slice(-4096));
    child.on('error', e => resolve({ code: 1, err: e.message }));
    child.on('close', code => resolve({ code: code === 0 && !out.trim() ? 1 : code ?? -1,
      cancelled: !!child.cancelRequested, out: out.trim(), err: err.trim() }));
    child.stdin.on('error', () => {});
    child.stdin.end(prompt);
  });
  return { child, result };
};
exports.limits = limits;
