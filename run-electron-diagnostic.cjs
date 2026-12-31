require('./stdio-guard');

const path = require('node:path');

if (process.versions.electron) {
  const { app } = require('electron');
  const { format } = require('node:util');
  const fail = error => {
    process.stderr.write(format(error) + '\n', () => app.exit(1));
  };

  process.on('uncaughtException', fail);
  process.on('unhandledRejection', fail);
  try {
    require(process.argv[2]);
  } catch (error) {
    fail(error);
  }
} else {
  const script = process.argv[2];
  if (!script) {
    console.error('Usage: node run-electron-diagnostic.cjs <script> [arguments]');
    process.exitCode = 1;
  } else {
    const { spawn } = require('node:child_process');
    const env = { ...process.env };
    delete env.ELECTRON_RUN_AS_NODE;

    const child = spawn(require('electron'), [
      __filename, path.resolve(script), ...process.argv.slice(3)
    ], { env, stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true });
    child.stdout.pipe(process.stdout, { end: false });
    child.stderr.pipe(process.stderr, { end: false });
    // Continue draining Electron if the launcher loses its own output reader.
    process.stdout.on('error', () => child.stdout.resume());
    process.stderr.on('error', () => child.stderr.resume());
    const timeout = setTimeout(() => {
      console.error('Electron diagnostic timed out after 30 seconds.');
      process.exitCode = 1;
      child.kill();
    }, 30000);

    child.once('error', error => {
      clearTimeout(timeout);
      console.error(error);
      process.exitCode = 1;
    });
    child.once('close', code => {
      clearTimeout(timeout);
      process.exitCode ||= code ?? 1;
    });
  }
}
