// TASK: shared constants for THE LAST POSTMARK — canvas size, palette, layout, timing.
// Every other file reads these; nothing here touches the DOM or changes at run time.

const VIEW_W = 960;
const VIEW_H = 540;
const TICK_HZ = 60;
const WALK_SPEED = 260; // pixels per second, so a click answers at once

// The whole room is painted from six colours; Mara's yellow coat is the only saturated accent.
const PALETTE = {
  umber: '#3a2a1e',
  umberDark: '#241a12',
  ochre: '#b98a3e',
  ochrePale: '#d9b26a',
  darkRed: '#6e2f26',
  slateTeal: '#33565e',
  slateDeep: '#1d3038',
  cream: '#efe3c8',
  paper: '#e6d7b4',
  ink: '#1c150e',
  gold: '#c9a227',
};

// Layout: the Memory Ledger owns the top-right; every hotspot stays left of x = 700.
const LEDGER_RECT = { x: 706, y: 10, w: 244, h: 196 };
const DIALOGUE_RECT = { x: 116, y: 402, w: 728, h: 80 };
const INVENTORY_RECT = { x: 0, y: 490, w: 960, h: 50 };
const OBJECTIVE_RECT = { x: 10, y: 10, w: 330, h: 40 };

// The floor Mara may walk on: one convex polygon, straight lines only, no pathfinding.
const FLOOR_POLY = [
  { x: 36, y: 428 }, { x: 700, y: 428 }, { x: 724, y: 522 }, { x: 24, y: 522 },
];

const GAME_TITLE = 'THE LAST POSTMARK';
const GAME_SUBTITLE = 'Greyhaven Post Office — the night the storm took the road';
