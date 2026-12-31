// Providers receive a session synchronously, even when startup is asynchronous.
// Register cancellation before awaiting anything. Finish after draining final text.
module.exports = function createSpeech(providers) {
  let current;
  function start(name, owner, options) {
    if (current || !Object.hasOwn(providers, name)) return false;
    const events = ['destroyed', 'render-process-gone', 'did-start-navigation'];
    let stopping = false;
    const session = {
      owner,
      get running() { return current === session && !stopping; },
      send(type, value) {
        if (current === session && !owner.isDestroyed())
          owner.send('voice:event', { type, value });
      },
      stop() {
        if (!session.running) return;
        stopping = true;
        try {
          if (session.cancel) session.cancel();
          else session.finish();
        } catch (error) {
          session.finish();
          throw error;
        }
      },
      finish(type) {
        if (current !== session) return;
        current = null;
        for (const event of events) owner.off(event, session.stop);
        if (type && !owner.isDestroyed()) owner.send('voice:event', { type });
      }
    };
    current = session;
    for (const event of events) owner.once(event, session.stop);
    function failed(error) {
      session.stop();
      session.finish();
      throw error;
    }
    function started(ok) {
      if (ok === false) session.finish();
      return ok;
    }
    try {
      const result = providers[name](session, options);
      return result?.then ? result.then(started, failed) : started(result);
    } catch (error) { return failed(error); }
  }
  return {
    start,
    get busy() { return !!current; },
    stop(owner) { if (current && current.owner === owner) current.stop(); }
  };
};
