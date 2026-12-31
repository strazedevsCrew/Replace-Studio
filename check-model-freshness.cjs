'use strict';
const fs = require('node:fs');
const path = require('node:path');
const SOURCE = 'https://learn.chatgpt.com/docs/models.md';

function officialModels(markdown) {
  // Model cards identify supported Work/Codex models; prose also mentions retired IDs.
  const ids = [...new Set([...markdown.matchAll(/\bslug="((?:gpt-|o\d)[a-z0-9.-]+)"/g)].map(m => m[1]))];
  if (ids.length < 3) throw new Error('Official model catalog format changed or response incomplete; review OpenAI Docs before publishing.');
  return ids;
}
function missingModels(markdown, renderer) {
  const block = renderer.match(/const MODELS = \[([\s\S]*?)\n\];/);
  if (!block) throw new Error('Model picker catalog not found.');
  const bundled = new Set([...block[1].matchAll(/\bid:\s*'([^']+)'/g)].map(m => m[1]));
  return officialModels(markdown).filter(id => !bundled.has(id));
}
async function check() {
  const response = await fetch(SOURCE, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`Official model check failed: HTTP ${response.status}`);
  const markdown = await response.text();
  const missing = missingModels(markdown, fs.readFileSync(path.join(__dirname, 'renderer.js'), 'utf8'));
  if (missing.length) throw new Error(`Neue offizielle Modelle fehlen in renderer.js: ${missing.join(', ')}. Modellliste und Release-Notizen vor dem Update aktualisieren.`);
  console.log(`Official model check passed (${new Date().toISOString()}): ${officialModels(markdown).join(', ')}; source: ${SOURCE}`);
}
module.exports = { officialModels, missingModels, check };
if (require.main === module) check().catch(error => { console.error(error.message); process.exitCode = 1; });
