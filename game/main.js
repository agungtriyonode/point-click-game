// TASK: bootstrap and the fixed-step loop. Owns the canvas, the baked scene, input wiring
// and the order the render layers are drawn in. With ?shot=<name> it instead stages one
// screenshot: sim setup, a fixed run of steps, one honest frame, and a ready flag.

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || '1') >>> 0;
const world = createWorld(seed || 1);
setupOpening(world);
const baked = bakeScene(world.seed);
let introShown = false;

function renderFrame() {
  ctx.drawImage(baked, 0, 0);
  drawDynamicRoom(ctx, world);
  drawRainWindow(ctx, world);
  drawLampGlow(ctx, world);
  drawElias(ctx, world);
  drawCounterFront(ctx, world);
  drawMara(ctx, world);
  drawLightning(ctx, world);
  drawDust(ctx, world);
  drawMemoryLedger(ctx, world);
  drawObjective(ctx, world);
  if (keys.highlight && world.mode === 'PLAY') drawHotspotHighlights(ctx, world);
  drawInventoryBar(ctx, world);
  if (world.mode === 'DIALOGUE') drawDialogue(ctx, world);
  if (world.mode === 'INSPECT') drawInspectCard(ctx, world);
  if (world.mode === 'TITLE') drawTitle(ctx, world);
  if (world.mode === 'ENDING') drawEnding(ctx, world);
  drawCursor(ctx, world);
}

function pumpInput() {
  const clicks = consumeClicks();
  if (clicks.left) { ensureAudio(); handleClick(world, pointer.x, pointer.y, 0); }
  if (clicks.right) handleClick(world, pointer.x, pointer.y, 2);
  const k = consumeKeys();
  if (k.escape || k.advance) {
    if (world.mode === 'DIALOGUE') { advanceDialogue(world); settlePendingEnding(world); }
    else if (world.mode === 'INSPECT') { world.inspect = null; world.mode = 'PLAY'; }
  }
  if (!introShown && world.mode === 'PLAY') {
    introShown = true;
    showOpening(world);
  }
  world.hoverId = world.mode === 'PLAY' ? (hitTestHotspots(pointer.x, pointer.y) || {}).id || null : null;
}

const shotName = params.get('shot');
if (shotName && SHOT_SCRIPTS[shotName]) {
  world.mode = 'PLAY';
  introShown = true;
  SHOT_SCRIPTS[shotName](world);
  for (let i = 0; i < 45; i++) stepWorld(world);
  renderFrame();
  window.__shotReady = true;
  document.body.dataset.ready = '1';
} else {
  bindPointer(canvas, () => canvas.getBoundingClientRect().width / VIEW_W);
  bindKeys();
  let last = performance.now();
  let acc = 0;
  const frame = (now) => {
    acc += Math.min(now - last, 250);
    last = now;
    pumpInput();
    while (acc >= 1000 / TICK_HZ) {
      stepWorld(world);
      acc -= 1000 / TICK_HZ;
    }
    playEvents(drainEvents(world));
    renderFrame();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
