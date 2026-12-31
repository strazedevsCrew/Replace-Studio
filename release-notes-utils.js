'use strict';
const valid = version => typeof version === 'string' && /^\d+\.\d+\.\d+$/.test(version);
function compare(a, b) {
  const left = a.split('.').map(Number), right = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) if (left[i] !== right[i]) return left[i] - right[i];
  return 0;
}
function unreadReleases(history, current, seen) {
  if (valid(seen) && compare(seen, current.version) >= 0) return [];
  // A new installation has no earlier acknowledged version.
  if (!valid(seen)) return [current];
  const releases = new Map(history.map(notes => [notes.version, notes]));
  releases.set(current.version, current);
  return [...releases.values()].filter(notes => valid(notes.version) && compare(notes.version, seen) > 0 && compare(notes.version, current.version) <= 0)
    .sort((a, b) => compare(b.version, a.version));
}
module.exports = { unreadReleases };
