// TASK: Mara's feet. She walks in a straight line inside the floor polygon at a fixed
// speed; an action queued by a click fires the tick she arrives, so using answers at once.

function walkTo(world, x, y) {
  const p = world.player;
  const target = clampToPoly(x, y, FLOOR_POLY);
  p.tx = target.x;
  p.ty = target.y;
  p.walking = true;
  if (target.x !== p.x) p.face = target.x > p.x ? 1 : -1;
}

function queueAction(world, action) {
  world.player.queue = action;
}

// Advances Mara one tick. Returns the queued action on the tick she arrives, else null.
function stepPlayer(world) {
  const p = world.player;
  if (!p.walking) return null;
  const step = WALK_SPEED / TICK_HZ;
  const d = dist2d(p.x, p.y, p.tx, p.ty);
  if (d <= step) {
    p.x = p.tx;
    p.y = p.ty;
    p.walking = false;
    const action = p.queue;
    p.queue = null;
    return action;
  }
  p.x += ((p.tx - p.x) / d) * step;
  p.y += ((p.ty - p.y) / d) * step;
  p.phase += step / 9;
  if ((world.tick & 15) === 0) pushEvent(world, 'step');
  return null;
}
