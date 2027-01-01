const { app } = require('electron');
const assert = require('node:assert/strict');
const path = require('node:path');
app.setPath('userData', require('node:fs').mkdtempSync(path.join(require('node:os').tmpdir(), 'copilot-test-')));
app.whenReady().then(async () => {
  const provider = require('./dist/win-unpacked/resources/app.asar/copilot.js');
  const limits = provider.limits({
    chat: { remainingPercentage: 68, resetDate: '2027-02-01T00:00:00Z' },
    completions: { remainingPercentage: 10 },
    premium_interactions: { entitlementRequests: -1, remainingPercentage: 0 }
  });
  assert.equal(limits.length, 1);
  assert.equal(limits[0].used_percent, 32);
  assert.ok(limits[0].resets_at);
  const account = await provider.auth(false);
  assert.match(account.status, /^(Bei GitHub anmelden|Angemeldet)/);
  console.log('Packaged Copilot account and quota checks passed');
  app.exit(0);
}).catch(error => { console.error(error); app.exit(1); });
