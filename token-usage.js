const fs = require('fs');
const path = require('path');
const readline = require('readline');

// Cache unchanged logs; cumulative snapshots must never be added together.
function createTokenReader() {
  const cache = new Map();
  return async function readTokenUsage(home) {
    const sessions = new Map();
    let available = false, partial = false;
    async function visit(dir) {
      let entries;
      try { entries = await fs.promises.readdir(dir, { withFileTypes: true }); available = true; }
      catch (error) { if (error.code !== 'ENOENT') partial = true; return; }
      for (const entry of entries) {
        const file = path.join(dir, entry.name);
        if (entry.isDirectory()) { await visit(file); continue; }
        if (!entry.isFile() || !entry.name.endsWith('.jsonl')) continue;
        try {
          const stat = await fs.promises.stat(file);
          let value = cache.get(file);
          if (!value || value.size !== stat.size || value.mtime !== stat.mtimeMs) {
            value = { size: stat.size, mtime: stat.mtimeMs, id: entry.name, total: null };
            const input = fs.createReadStream(file, { encoding: 'utf8' });
            const lines = readline.createInterface({ input, crlfDelay: Infinity });
            try {
              for await (const line of lines) {
                if (!line.includes('session_meta') && !line.includes('token_count')) continue;
                let event; try { event = JSON.parse(line); } catch { continue; }
                if (event.type === 'session_meta' && event.payload?.id) value.id = event.payload.id;
                const count = event.payload?.type === 'token_count' ? event.payload.info?.total_token_usage?.total_tokens : null;
                if (typeof count === 'number' && Number.isSafeInteger(count) && count >= 0) value.total = Math.max(value.total ?? 0, count);
              }
            } finally { lines.close(); input.destroy(); }
            cache.set(file, value);
          }
          if (value.total != null) sessions.set(value.id, Math.max(sessions.get(value.id) ?? 0, value.total));
        } catch { partial = true; }
      }
    }
    await visit(path.join(home, 'sessions'));
    await visit(path.join(home, 'archived_sessions'));
    return { total: sessions.size ? [...sessions.values()].reduce((a, b) => a + b, 0) : null, sessions: sessions.size, available, partial };
  };
}
module.exports = { createTokenReader };
