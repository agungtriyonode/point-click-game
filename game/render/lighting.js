// TASK: moving light and weather over the baked room: rain inside the window's rectangle
// only, the counter lamp's warm flicker, and the scheduled lightning that whites the glass.

function drawRainWindow(ctx, world) {
  const x0 = 358, y0 = 76, w = 124, h = 206;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, y0, w, h);
  ctx.clip();
  ctx.strokeStyle = 'rgba(190,214,222,0.5)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 46; i++) {
    const speed = 5 + hash2(i, 7) * 5;
    const rx = x0 + hash2(i, 3) * w;
    const ry = y0 + ((hash2(i, 5) * h + world.tick * speed) % h);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 3, ry + 11);
    ctx.stroke();
  }
  // Runoff on the sill when the window still rattles; latched, the glass clears a little.
  if (!world.flags.windowLatched) {
    ctx.fillStyle = 'rgba(190,214,222,0.10)';
    ctx.fillRect(x0, y0, w, h);
  }
  ctx.restore();
}

function drawLampGlow(ctx, world) {
  const flicker = 0.9 + 0.1 * Math.sin(world.tick / 9) * Math.sin(world.tick / 3.7);
  const g = ctx.createRadialGradient(651, 252, 4, 651, 252, 120);
  g.addColorStop(0, 'rgba(255,214,130,' + (0.5 * flicker).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(255,214,130,0)');
  ctx.fillStyle = g;
  ctx.fillRect(520, 130, 280, 260);
}

function drawLightning(ctx, world) {
  if (world.lightningFlash <= 0) return;
  const a = world.lightningFlash / 7;
  ctx.fillStyle = 'rgba(220,232,240,' + (0.35 * a).toFixed(3) + ')';
  ctx.fillRect(356, 74, 128, 210);
  ctx.fillStyle = 'rgba(220,232,240,' + (0.10 * a).toFixed(3) + ')';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
}

function drawDust(ctx, world) {
  ctx.fillStyle = 'rgba(239,227,200,0.35)';
  for (let i = 0; i < 14; i++) {
    const x = 480 + hash2(i, 11) * 200;
    const y = 250 + hash2(i, 13) * 130 + Math.sin(world.tick / 40 + i) * 4;
    ctx.fillRect(x, y, 1.6, 1.6);
  }
}
