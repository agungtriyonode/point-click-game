// TASK: the world itself — one plain object holding the whole run, and the fixed 60 Hz
// step that advances it: Mara walks, a queued action fires on arrival, the storm keeps time.
// No wall clock and no unseeded chance anywhere: the same seed and the same clicks
// replay the same night, byte for byte.

function createWorld(seed) {
  return {
    seed,
    rng: createRng(seed),
    tick: 0,
    actionCount: 0,
    mode: 'TITLE',
    deeds: [],
    wrongShows: 0,
    cooldownActions: 0,
    flags: {
      K_ADDRESS: false, K_LIGHTHOUSE: false, SLOT_KNOWN: false,
      deskTidied: false, windowLatched: false, drawerOpened: false, posted: false,
    },
    inventory: START_INVENTORY.slice(),
    selected: null,
    newItem: null,
    player: { x: 180, y: 472, tx: 180, ty: 472, walking: false, queue: null, face: 1, phase: 0 },
    dialogue: null,
    inspect: null,
    ending: null,
    pendingEnding: false,
    eliasPose: 'idle',
    events: [],
    lightningAt: 60 * 7,
    lightningFlash: 0,
    uiSlots: null,
    uiChoices: null,
    hoverId: null,
  };
}

function stepWorld(world) {
  world.tick += 1;
  const arrived = stepPlayer(world);
  if (arrived) performVerb(world, arrived.hotspotId, arrived.verb, arrived.itemId);
  if (world.tick === world.lightningAt) {
    world.lightningFlash = 7;
    pushEvent(world, 'thunder');
    world.lightningAt = world.tick + Math.floor(world.rng.range(60 * 6, 60 * 13));
  }
  if (world.lightningFlash > 0) world.lightningFlash -= 1;
}
