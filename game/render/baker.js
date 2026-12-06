// TASK: bakeScene — paints the whole still room once into an offscreen canvas (seeded, so
// it is the same room every load), leaving per-frame drawing to characters and weather.

function bakeScene(seed) {
  const c = document.createElement('canvas');
  c.width = VIEW_W;
  c.height = VIEW_H;
  const ctx = c.getContext('2d');
  const rng = createRng(seed * 7919 + 13);
  drawRoomShapes(ctx, rng);
  // A standing pool of lamplight on the floorboards before the counter.
  const g = ctx.createRadialGradient(585, 330, 20, 585, 330, 260);
  g.addColorStop(0, 'rgba(217,178,106,0.27)');
  g.addColorStop(1, 'rgba(217,178,106,0)');
  ctx.fillStyle = g;
  ctx.fillRect(300, 200, 660, 340);
  paperGrain(ctx, rng, VIEW_W, VIEW_H);
  vignette(ctx, VIEW_W, VIEW_H);
  return c;
}
