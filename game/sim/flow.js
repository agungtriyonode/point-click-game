// TASK: the flow of modes — TITLE, PLAY, DIALOGUE, INSPECT, ENDING — and the one place
// raw clicks become intent: walk there, then act; click text to complete it, then close it.

function restartRun(world) {
  const fresh = createWorld(world.seed);
  for (const k of Object.keys(world)) delete world[k];
  Object.assign(world, fresh);
  world.mode = 'PLAY';
}

function settlePendingEnding(world) {
  if (!world.dialogue && world.pendingEnding) {
    world.pendingEnding = false;
    world.ending = endingFor(world);
    world.mode = 'ENDING';
  }
}

// Inventory clicks are resolved by the slot rects the HUD drew last frame (world.uiSlots).
function handleInventoryClick(world, x, y) {
  if (!world.uiSlots) return false;
  for (const slot of world.uiSlots) {
    if (pointInRect(x, y, slot.rect)) {
      if (slot.itemId) selectItem(world, slot.itemId);
      return true;
    }
  }
  return false;
}

function handleClick(world, x, y, button) {
  if (world.mode === 'TITLE') { world.mode = 'PLAY'; return; }
  if (world.mode === 'ENDING') { restartRun(world); return; }
  if (world.mode === 'INSPECT') { world.inspect = null; world.mode = 'PLAY'; return; }
  if (world.mode === 'DIALOGUE') {
    const d = world.dialogue;
    if (d && d.choices && world.uiChoices) {
      for (const c of world.uiChoices) {
        if (pointInRect(x, y, c.rect)) { performChoice(world, c.id); return; }
      }
      return;
    }
    advanceDialogue(world);
    settlePendingEnding(world);
    return;
  }
  // PLAY
  if (y >= INVENTORY_RECT.y && handleInventoryClick(world, x, y)) return;
  const spot = hitTestHotspots(x, y);
  if (spot) {
    const verb = button === 2 ? 'look' : verbsFor(world, spot);
    const itemId = verb === 'use' ? world.selected : null;
    walkTo(world, spot.stand.x, spot.stand.y);
    queueAction(world, { hotspotId: spot.id, verb, itemId });
    if (itemId) clearSelection(world);
    return;
  }
  clearSelection(world);
  walkTo(world, x, y);
}
