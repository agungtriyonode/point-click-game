// TASK: the hotspots of the one room — polygons to click, the floor point Mara walks to,
// and the verb each one answers. Left click is the primary verb; right click always LOOKs.

const HOTSPOTS = [
  {
    id: 'sorting_desk', label: 'Sorting Desk', primary: 'use',
    poly: [{ x: 56, y: 286 }, { x: 336, y: 286 }, { x: 336, y: 428 }, { x: 56, y: 428 }],
    stand: { x: 196, y: 452 },
  },
  {
    id: 'rain_window', label: 'Rain Window', primary: 'use',
    poly: [{ x: 348, y: 66 }, { x: 492, y: 66 }, { x: 492, y: 292 }, { x: 348, y: 292 }],
    stand: { x: 420, y: 448 },
  },
  {
    id: 'town_map', label: 'Town Map', primary: 'use',
    poly: [{ x: 508, y: 44 }, { x: 624, y: 44 }, { x: 624, y: 180 }, { x: 508, y: 180 }],
    stand: { x: 566, y: 446 },
  },
  {
    id: 'wall_clock', label: 'Wall Clock', primary: 'look',
    poly: [{ x: 640, y: 66 }, { x: 696, y: 66 }, { x: 696, y: 142 }, { x: 640, y: 142 }],
    stand: { x: 668, y: 446 },
  },
  {
    id: 'mail_slot', label: 'Locked Mail Slot', primary: 'use',
    poly: [{ x: 352, y: 306 }, { x: 436, y: 306 }, { x: 436, y: 442 }, { x: 352, y: 442 }],
    stand: { x: 394, y: 462 },
  },
  {
    id: 'drawer', label: 'Counter Drawer', primary: 'use',
    poly: [{ x: 500, y: 348 }, { x: 584, y: 348 }, { x: 584, y: 402 }, { x: 500, y: 402 }],
    stand: { x: 542, y: 452 },
  },
  {
    id: 'elias', label: 'Elias', primary: 'talk',
    poly: [{ x: 516, y: 176 }, { x: 616, y: 176 }, { x: 616, y: 336 }, { x: 516, y: 336 }],
    stand: { x: 566, y: 452 },
  },
];

function hotspotById(id) {
  for (const h of HOTSPOTS) if (h.id === id) return h;
  return null;
}
