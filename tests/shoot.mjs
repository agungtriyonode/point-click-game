// TASK: screenshot + playtest driver. Serves game/ locally, drives the real Chromium
// over CDP with Node's built-in WebSocket — no packages. Captures the four ?shot=
// stagings as JPEGs into screenshots/, then plays the honest route with real mouse
// clicks (title → inspect → deeds → map → talk → key → slot) and asserts the WARM
// ending with a clean console. Also verifies a shot loads from file://.

import { spawn } from 'node:child_process';
import { writeFileSync, readFileSync } from 'node:fs';

const ROOT = new URL('../', import.meta.url).pathname;
const CHROME = process.env.HOME + '/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const PORT = 8931;
const shots = JSON.parse(readFileSync(ROOT + 'shots.json', 'utf8'));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const server = spawn('node', ['serve.ts', '--port', String(PORT)], { cwd: ROOT, stdio: 'ignore' });
const chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--remote-debugging-port=9223', '--window-size=1200,800', 'about:blank',
], { stdio: 'ignore' });

async function cdpSocket() {
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch('http://127.0.0.1:9223/json/list')).json();
      const page = list.find((t) => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch { /* not up yet */ }
    await sleep(250);
  }
  throw new Error('chromium CDP never came up');
}

let msgId = 0;
const pending = new Map();
const errors = [];
const ws = new WebSocket(await cdpSocket());
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
ws.addEventListener('message', (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') errors.push('exception: ' + (m.params.exceptionDetails.text || ''));
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
    errors.push('console.error: ' + m.params.args.map((a) => a.value || a.description || '').join(' '));
  }
});
function send(method, params = {}) {
  return new Promise((resolve) => {
    const id = ++msgId;
    pending.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
  });
}
async function evalJs(expr) {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.result.exceptionDetails) throw new Error('page eval failed: ' + expr + ' → ' + r.result.exceptionDetails.text);
  return r.result.result.value;
}
async function navigate(url) {
  await send('Page.navigate', { url });
}
async function waitReady() {
  for (let i = 0; i < 80; i++) {
    if (await evalJs('window.__shotReady === true')) return;
    await sleep(150);
  }
  throw new Error('shot never flagged ready');
}
async function canvasRect() {
  return evalJs('(() => { const r = document.getElementById("game").getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })()');
}
async function clickAt(gx, gy, button = 'left', clickCount = 1) {
  const r = await canvasRect();
  const x = r.x + (gx / 960) * r.w;
  const y = r.y + (gy / 540) * r.h;
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button, clickCount });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button, clickCount });
}
async function rightClickAt(gx, gy) {
  const r = await canvasRect();
  const x = r.x + (gx / 960) * r.w, y = r.y + (gy / 540) * r.h;
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'right', clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'right', clickCount: 1 });
}

await send('Page.enable');
await send('Runtime.enable');

// --- screenshots ---------------------------------------------------------------
for (const shot of shots) {
  await navigate('http://127.0.0.1:' + PORT + '/index.html' + shot.query);
  await waitReady();
  const r = await canvasRect();
  const shotRes = await send('Page.captureScreenshot', {
    format: 'jpeg', quality: 88,
    clip: { x: r.x, y: r.y, width: r.w, height: r.h, scale: 1 },
  });
  writeFileSync(ROOT + 'screenshots/' + shot.name, Buffer.from(shotRes.result.data, 'base64'));
  console.log('captured', shot.name);
}

// --- file:// smoke test ----------------------------------------------------------
await navigate('file://' + ROOT + 'game/index.html?shot=cover&seed=1');
await waitReady();
console.log('file:// shot loads and flags ready');

// --- full playtest: the honest route with real clicks -----------------------------
await navigate('http://127.0.0.1:' + PORT + '/index.html?seed=3');
await sleep(600);
const mode0 = await evalJs('world.mode');
if (mode0 !== 'TITLE') throw new Error('expected TITLE, got ' + mode0);
await clickAt(480, 270); await sleep(300);            // title → intro narration
await clickAt(480, 300); await sleep(120);            // complete the line
await clickAt(480, 300); await sleep(200);            // close it
await rightClickAt(196, 350); await sleep(2200);      // LOOK desk → inspect card
if ((await evalJs('world.mode')) !== 'INSPECT') throw new Error('inspect did not open');
if (!(await evalJs('world.flags.K_ADDRESS'))) throw new Error('address not learned');
await clickAt(480, 300); await sleep(200);            // put the card back
await clickAt(196, 350); await sleep(1200);           // tidy the desk
await clickAt(480, 300); await clickAt(480, 300); await sleep(200);
await clickAt(420, 180); await sleep(2200);           // latch the window
await clickAt(480, 300); await clickAt(480, 300); await sleep(200);
const slotPostmark = await evalJs('(() => { const s = world.uiSlots.find(s => s.itemId === "brass_postmark"); return { x: s.rect.x + 30, y: s.rect.y + 19 }; })()');
await clickAt(slotPostmark.x, slotPostmark.y); await sleep(150);
await clickAt(566, 140); await sleep(2400);           // postmark on the map
if (!(await evalJs('world.flags.K_LIGHTHOUSE'))) throw new Error('lighthouse not proven');
await clickAt(480, 300); await clickAt(480, 300); await sleep(200);
await clickAt(566, 250); await sleep(1800);           // talk to Elias
async function clickChoice(id) {
  const c = await evalJs('(() => { const c = world.uiChoices.find(c => c.id === "' + id + '"); return c ? { x: c.rect.x + c.rect.w / 2, y: c.rect.y + 11 } : null; })()');
  if (!c) throw new Error('choice not offered: ' + id);
  await clickAt(c.x, c.y);
  await sleep(250);
}
await clickChoice('listen');
await clickChoice('show_letter');
if (!(await evalJs('world.flags.SLOT_KNOWN'))) throw new Error('slot secret not earned');
await clickAt(480, 300); await clickAt(480, 300); await sleep(200); // close success line
const slotKey = await evalJs('(() => { const s = world.uiSlots.find(s => s.itemId === "brass_key"); return { x: s.rect.x + 30, y: s.rect.y + 19 }; })()');
await clickAt(slotKey.x, slotKey.y); await sleep(150);
await clickAt(394, 370); await sleep(2400);           // key in the slot
await clickAt(480, 300); await sleep(120);            // complete "posted" line
await clickAt(480, 300); await sleep(300);            // close → ending
const endMode = await evalJs('world.mode');
const endKind = await evalJs('world.ending && world.ending.kind');
console.log('playtest end state:', endMode, endKind, '| trust:', await evalJs('trustLevel(world)'));
if (endMode !== 'ENDING' || endKind !== 'WARM') throw new Error('playtest did not reach the WARM ending');

if (errors.length) throw new Error('page errors:\n' + errors.join('\n'));
console.log('console: zero errors');
console.log('SHOOT + PLAYTEST OK');
ws.close();
chrome.kill();
server.kill();
