// A GUI app can outlive the terminal or diagnostic process that launched it.
// Install before Electron/dependencies so their console output is protected too.
function guardOutput(stream) {
  if (!stream) return;
  let disconnected = false;
  const write = stream.write;
  stream.on('error', error => {
    if (error.code !== 'EPIPE') throw error;
    disconnected = true;
  });
  stream.write = function (...args) {
    const callback = typeof args.at(-1) === 'function' ? args.at(-1) : null;
    if (!disconnected) {
      try { return write.apply(this, args); }
      catch (error) {
        if (error.code !== 'EPIPE') throw error;
        disconnected = true;
      }
    }
    // Discard logging to a closed pipe, including subsequent writes.
    if (callback) process.nextTick(callback);
    return true;
  };
}

guardOutput(process.stdout);
guardOutput(process.stderr);
