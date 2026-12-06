// TASK: prove THE LAST POSTMARK cannot soft-lock. Loads the real sim (data + sim files,
// no DOM) into a vm context, explores every reachable state with BFS over the discrete
// action set, and checks that an ending is reachable from EVERY state — including the
// drawer path, where trust bottoms out at -2 and must still recover to the key.
// Then: golden replays for the honest and drawer routes, and a 5-seed fuzz.

import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import { createHash } from 'node:crypto';

const GAME = new URL('../game/', import.meta.url);
const FILES = [
  'core/consts.js', 'core/rng.js', 'core/mathx.js',
  'data/items.js', 'data/deeds.js', 'data/hotspots.js', 'data/dialogue.js',
  'sim/events.js', 'sim/memory.js', 'sim/inventory.js', 'sim/puzzle.js',
  'sim/dialogue.js', 'sim/hotspots.js', 'sim/player.js', 'sim/flow.js', 'sim/world.js',
];
const ctx = createContext({});
for (const f of FILES) runInContext(readFileSync(new URL(f, GAME), 'utf8'), ctx, { filename: f });
const S = (expr) => runInContext(expr, ctx);

function cloneWorld(w) {
  const c = S('createWorld')(w.seed);
  c.deeds = w.deeds.map((d) => ({ ...d }));
  c.wrongShows = w.wrongShows;
  c.cooldownActions = w.cooldownActions;
  c.actionCount = w.actionCount;
  c.flags = { ...w.flags };
  c.inventory = [...w.inventory];
  c.selected = null;
  c.mode = 'PLAY';
  c.dialogue = null;
  c.inspect = null;
  return c;
}

function stateKey(w) {
  return JSON.stringify({
    d: w.deeds.map((x) => x.id).sort(),
    f: w.flags,
    i: [...w.inventory].sort(),
    ws: Math.min(w.wrongShows, 3),
    cd: w.cooldownActions,
  });
}

function actionsFor(w) {
  const acts = [];
  const spots = S('HOTSPOTS').map((h) => h.id);
  for (const id of spots) {
    acts.push((c) => S('performVerb')(c, id, 'look', null));
    acts.push((c) => S('performVerb')(c, id, id === 'elias' ? 'talk' : 'use', null));
    for (const item of [...w.inventory]) acts.push((c) => S('performVerb')(c, id, 'use', item));
  }
  for (const ch of S('visibleChoices')(w)) acts.push((c) => S('performChoice')(c, ch.id));
  return acts;
}

// --- BFS over every reachable state -------------------------------------------
const start = S('createWorld')(1);
start.mode = 'PLAY';
const seen = new Map();
const edges = new Map();
const queue = [start];
seen.set(stateKey(start), start);
while (queue.length) {
  const w = queue.shift();
  const k = stateKey(w);
  const outs = new Set();
  if (!w.flags.posted) {
    for (const act of actionsFor(w)) {
      const c = cloneWorld(w);
      act(c);
      const ck = stateKey(c);
      outs.add(ck);
      if (!seen.has(ck)) { seen.set(ck, c); queue.push(c); }
    }
  }
  edges.set(k, outs);
}
// Reverse reachability from every posted state.
const postedKeys = [...seen.keys()].filter((k) => seen.get(k).flags.posted);
const canFinish = new Set(postedKeys);
let grew = true;
while (grew) {
  grew = false;
  for (const [k, outs] of edges) {
    if (canFinish.has(k)) continue;
    for (const o of outs) if (canFinish.has(o)) { canFinish.add(k); grew = true; break; }
  }
}
const stuck = [...seen.keys()].filter((k) => !canFinish.has(k));
console.log('reachable states:', seen.size, '| posted states:', postedKeys.length, '| stuck states:', stuck.length);
if (!postedKeys.length) throw new Error('FAIL: no ending is reachable at all');
if (stuck.length) throw new Error('FAIL: soft-locked states exist: ' + stuck.slice(0, 3).join(' ; '));

// --- Golden replays -------------------------------------------------------------
function play(script) {
  const w = S('createWorld')(7);
  w.mode = 'PLAY';
  for (const [fn, ...args] of script) S(fn)(w, ...args);
  return w;
}
const honest = play([
  ['performVerb', 'sorting_desk', 'look', null],          // address scrap
  ['performVerb', 'sorting_desk', 'use', null],           // RETURNED_LETTERS
  ['performVerb', 'rain_window', 'use', null],            // CLOSED_WINDOW
  ['performVerb', 'town_map', 'use', 'brass_postmark'],   // K_LIGHTHOUSE
  ['performChoice', 'listen'],                            // LISTENED → trust 3 (clamped from 4)
  ['performChoice', 'show_letter'],                       // brass key
  ['performVerb', 'mail_slot', 'use', 'brass_key'],       // posted
]);
if (!honest.flags.posted) throw new Error('FAIL: honest route does not finish');
if (S('endingFor')(honest).kind !== 'WARM') throw new Error('FAIL: honest route should end WARM, got ' + S('endingFor')(honest).kind);

const drawer = play([
  ['performVerb', 'drawer', 'use', null],                 // SNOOPED, K_LIGHTHOUSE, trust -2
  ['performChoice', 'apologize'],                         // APOLOGIZED → -1
  ['performVerb', 'sorting_desk', 'use', null],           // RETURNED → +1
  ['performVerb', 'rain_window', 'use', null],            // CLOSED → +2
  ['performVerb', 'sorting_desk', 'look', null],          // K_ADDRESS
  ['performChoice', 'show_letter'],                       // key at trust 2
  ['performVerb', 'mail_slot', 'use', 'brass_key'],
]);
if (!drawer.flags.posted) throw new Error('FAIL: drawer route does not recover to the ending');
if (S('endingFor')(drawer).kind !== 'SCARRED') throw new Error('FAIL: drawer route should end SCARRED, got ' + S('endingFor')(drawer).kind);

// Determinism: the same script twice must land on the same state hash.
const h1 = createHash('sha256').update(stateKey(honest)).digest('hex');
const honest2 = play([
  ['performVerb', 'sorting_desk', 'look', null],
  ['performVerb', 'sorting_desk', 'use', null],
  ['performVerb', 'rain_window', 'use', null],
  ['performVerb', 'town_map', 'use', 'brass_postmark'],
  ['performChoice', 'listen'],
  ['performChoice', 'show_letter'],
  ['performVerb', 'mail_slot', 'use', 'brass_key'],
]);
const h2 = createHash('sha256').update(stateKey(honest2)).digest('hex');
if (h1 !== h2) throw new Error('FAIL: replay is not deterministic');
console.log('golden replays: honest → WARM, drawer → SCARRED, replay hash identical:', h1.slice(0, 12));

// --- Fuzz -----------------------------------------------------------------------
const ITEM_IDS = Object.keys(S('ITEMS'));
for (let seed = 1; seed <= 5; seed++) {
  const rng = S('createRng')(seed * 101);
  const w = S('createWorld')(seed);
  w.mode = 'PLAY';
  const spots = S('HOTSPOTS').map((h) => h.id);
  for (let i = 0; i < 1000; i++) {
    const acts = actionsFor(w);
    acts[Math.floor(rng.next() * acts.length)](w);
    const t = S('trustLevel')(w);
    if (t < -2 || t > 3) throw new Error('FAIL: trust out of range: ' + t);
    for (const it of w.inventory) if (!ITEM_IDS.includes(it)) throw new Error('FAIL: unknown item ' + it);
    const once = w.deeds.filter((d) => S('DEEDS')[d.id].once);
    if (new Set(once.map((d) => d.id)).size !== once.length) throw new Error('FAIL: a once-deed was recorded twice');
  }
}
console.log('fuzz: 5 seeds × 1000 actions, no exception, no invariant broken');
console.log('SOLVE OK');
