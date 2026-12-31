const fs = require('node:fs');
const assert = require('node:assert/strict');
const src = fs.readFileSync('renderer.js','utf8');
const trigger = new EventTarget(), menu = new EventTarget(), document = new EventTarget();
trigger.contains = node => node === trigger;
menu.contains = node => node === menu;
menu.querySelector = () => null;
const mouse = type => Object.assign(new Event(type), {pointerType:'mouse'});
let open = false, timer;
const run = new Function('$','accountMenu','document','setTimeout','clearTimeout','setAccountMenuOpen', `
  const update = setAccountMenuOpen; setAccountMenuOpen = value => update(accountMenuOpen = value);
  let loggedIn = true, accountMenuOpen = false;
  const setUsageOpen = () => {}, drawAccountMenu = () => {};
  const refreshUsage = () => new Promise(() => {});
  ${src.slice(src.indexOf('let accountMenuPinned'),src.indexOf('function setAccountMenuOpen'))}
  ${src.slice(src.indexOf('function closeAccountMenu'),src.indexOf('function drawAccountMenu'))}
  ${src.slice(src.indexOf('function showAccountMenu'),src.indexOf("accountMenu.addEventListener('keydown'"))}
`);
run(()=>trigger, menu, document, fn=>timer=fn, ()=>timer=null, value=>open=value);
trigger.dispatchEvent(mouse('pointerenter'));
assert.ok(open);
trigger.dispatchEvent(mouse('pointerleave'));
menu.dispatchEvent(mouse('pointerenter'));
assert.equal(timer,null);
menu.dispatchEvent(mouse('pointerleave'));
timer();
assert.ok(!open);
trigger.dispatchEvent(mouse('pointerenter'));
trigger.onclick();
trigger.dispatchEvent(mouse('pointerleave'));
timer?.();
assert.ok(open);
trigger.onclick();
assert.ok(!open);
trigger.onclick();
assert.ok(open);
document.dispatchEvent(mouse('pointerdown'));
assert.ok(!open);

