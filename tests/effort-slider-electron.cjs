'use strict';
// Run with: node run-electron-diagnostic.cjs tests/effort-slider-electron.cjs [--screenshots]
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');

if (process.versions.electron) {
  const { app, BrowserWindow, ipcMain } = require('electron');
  app.disableHardwareAcceleration();
  app.setPath('userData', fs.mkdtempSync(path.join(os.tmpdir(), 'nodus-effort-')));
  const replies = {
    'window:state': {}, 'update:state': { status: 'current' }, 'discord:state': {},
    'preferences:initial-project': null, 'preferences:save': true, 'release-notes:get': null,
    'codex:check': { ok: false }
  };
  for (const [channel, reply] of Object.entries(replies)) ipcMain.handle(channel, () => reply);
  app.whenReady().then(async () => {
    const window = new BrowserWindow({
      show: false, width: 900, height: 600,
      webPreferences: {
        preload: require.resolve('../preload.js'), backgroundThrottling: false, offscreen: true, partition: 'effort-test'
      }
    });
    const web = window.webContents;
    web.on('console-message', (_event, level, message) => {
      if (level >= 3) console.error(message);
    });
    web.session.webRequest.onBeforeRequest(({ url }, reply) => reply({ cancel: /^https?:/.test(url) }));
    await window.loadFile(path.resolve(__dirname, '../index.html'));
    await verifySlider(web, app.getPath('userData'));
    console.log('Effort slider geometry, drag, wheel and keyboard checks passed.');
    app.quit();
  });
}

async function verifySlider(web, profile) {
  const run = script => web.executeJavaScript(script);
  const send = event => web.sendInputEvent(event);
  const capture = async name => {
    if (!process.argv.includes('--screenshots')) return;
    await delay(80);
    const crop = await run(`(() => {
      const {x, y, width, height} = document.querySelector('.effort-menu').getBoundingClientRect();
      return { x: Math.floor(x) - 8, y: Math.floor(y) - 8, width: Math.ceil(width) + 16, height: Math.ceil(height) + 16 };
    })()`);
    const screenshot = await web.capturePage(crop);
    const file = path.join(profile, name + '.png');
    fs.writeFileSync(file, screenshot.toPNG());
    console.log(file);
  };
  const state = () => run(`(() => {
    const track = document.querySelector('.effort-rail');
    const rail = track.getBoundingClientRect();
    const style = getComputedStyle(track);
    const thumb = document.querySelector('.effort-thumb').getBoundingClientRect();
    const slider = document.querySelector('.effort-slider');
    return {
      x: thumb.left + thumb.width / 2, y: thumb.top + thumb.height / 2,
      left: rail.left + thumb.width / 2, right: rail.right - thumb.width / 2,
      color: style.backgroundColor, accent: style.getPropertyValue('--accent').trim(),
      overflow: style.overflow, railHeight: rail.height,
      inset: Math.min(thumb.top - rail.top, rail.bottom - thumb.bottom,
        thumb.left - rail.left, rail.right - thumb.right),
      size: [thumb.width, thumb.height], value: slider.valueAsNumber, max: Number(slider.max),
      saved: JSON.parse(localStorage.getItem('cn_set')).effort,
      label: slider.getAttribute('aria-valuetext'),
      pressed: document.querySelector('.effort-option[aria-pressed=true]').textContent
    };
  })()`);
  const check = async (value, saved, tolerance = 0) => {
    const until = Date.now() + 1500;
    let s, x;
    do {
      await delay(20);
      s = await state();
      assert.ok(s.size.every(px => Math.abs(px - 28) < .001), JSON.stringify(s.size));
      assert.equal(s.inset, -2);
      assert.equal(s.railHeight, 24);
      assert.equal(s.overflow, 'visible');
      const rgb = s.accent.slice(1).match(/../g).map(hex => parseInt(hex, 16));
      assert.equal(s.color, `rgb(${rgb.join(', ')})`);
      x = s.left + (s.right - s.left) * value / s.max;
      if (Math.abs(s.value - value) <= tolerance && s.saved === saved && Math.abs(s.x - x) < 1) break;
    } while (Date.now() < until);
    assert.ok(Math.abs(s.value - value) <= tolerance, JSON.stringify({ value, s }));
    assert.equal(s.saved, saved);
    assert.equal(s.label, s.pressed);
    assert.ok(Math.abs(s.x - x) < 1, JSON.stringify({ x, s }));
    return s;
  };

  await run(`
    document.querySelector('#pe').click();
    document.querySelector('.effort-heading').click();
    document.querySelector('.effort-model-list [data-model="gpt-6.3-astra"]').click();
    document.querySelector('.effort-option').click();
    Promise.all(document.querySelector('.effort-menu').getAnimations({subtree:true})
      .map(animation => animation.finished.catch(() => {}))).then(() => null);
  `);
  assert.ok(await run("!!document.querySelector('.effort-thumb')"), 'Missing visible thumb');
  const start = await check(0, 'low');
  await capture('low');
  assert.equal(start.max, 4);
  const x = Math.round(start.x), y = Math.round(start.y);
  const drag = Math.round(start.left + (start.right - start.left) * .68);
  // A hidden window needs emulated focus for native range pointer capture.
  web.debugger.attach('1.3');
  await web.debugger.sendCommand('Emulation.setFocusEmulationEnabled', { enabled: true });
  const mouse = (type, x, buttons) => web.debugger.sendCommand('Input.dispatchMouseEvent',
    { type, x, y, button: 'left', buttons, clickCount: 1 });
  await mouse('mousePressed', x, 1);
  await mouse('mouseMoved', Math.round(start.left + (start.right - start.left) * .28), 1);
  await check(1.12, 'medium', .03);
  const high = await run(`(() => {
    const rect = document.querySelector('.effort-option[aria-label="Hoch"]').getBoundingClientRect();
    return Math.round(rect.left + rect.width / 2);
  })()`);
  await mouse('mouseMoved', high, 1);
  await check(2, 'high', .03);
  assert.equal(await run("document.querySelector('#pe .composer-model-effort').textContent"), 'Hoch');
  await mouse('mouseMoved', drag, 1);
  await check(2.72, 'ultra', .03);
  await mouse('mouseReleased', drag, 0);
  await check(3, 'ultra');
  await capture('ultra');

  const wheel = deltaY => send({ type: 'mouseWheel', x: drag, y, deltaX: 0, deltaY });
  await run(`
    document.querySelector('.effort-handle').addEventListener('transitionrun', event => {
      if (event.propertyName === 'transform') event.target.dataset.moved = 'yes';
    });
  `);
  wheel(120);
  await check(4, 'persistent');
  await capture('persistent');
  assert.ok(await run(`matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.querySelector('.effort-handle').dataset.moved === 'yes'`), 'Missing wheel animation');
  wheel(-120);
  await check(3, 'ultra');

  await run("document.querySelector('.effort-slider').focus()");
  for (const [keyCode, value, saved] of [['Left', 2, 'high'], ['Home', 0, 'low'], ['End', 4, 'persistent']]) {
    send({ type: 'keyDown', keyCode });
    send({ type: 'keyUp', keyCode });
    await check(value, saved);
  }

  await run(`
    document.body.classList.add('pref-reduceMotion');
    document.querySelector('.effort-heading').click();
    document.querySelector('.effort-model-list [data-model="gpt-6-luna"]').click();
    document.querySelector('.effort-option').click();
  `);
  assert.equal((await check(0, 'low')).max, 2);
  wheel(120);
  await check(1, 'medium');
  assert.equal(await run(`getComputedStyle(document.querySelector('.effort-handle')).transitionDuration`), '0s');
  await capture('luna');
  web.debugger.detach();
}
