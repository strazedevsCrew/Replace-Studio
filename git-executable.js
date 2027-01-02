const { existsSync, readdirSync } = require('fs');
const path = require('path');

function gitExecutable() {
  if (process.platform === 'win32') {
    const installed = [
      path.join(process.env.ProgramFiles || 'C:/Program Files', 'Git', 'cmd', 'git.exe'),
      path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Git', 'cmd', 'git.exe')
    ].find(existsSync);
    if (installed) return installed;
  }
  if (process.platform === 'win32' && process.env.LOCALAPPDATA) {
    const desktop = path.join(process.env.LOCALAPPDATA, 'GitHubDesktop');
    try {
      const versions = readdirSync(desktop).filter(name => /^app-/.test(name))
        .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
      for (const version of versions) {
        const exe = path.join(desktop, version, 'resources', 'app', 'git', 'cmd', 'git.exe');
        if (existsSync(exe)) return exe;
      }
    } catch {}
  }
  return 'git';
}

module.exports = { gitExecutable };
