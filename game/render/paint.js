// TASK: the painted look. Big flat shapes first, then hundreds of short seeded brush
// strokes over them, a sheet of paper grain, and a vignette — all baked once, so the
// per-frame cost of the game is only its characters and weather.

function brushStrokes(ctx, rng, x, y, w, h, colors, count, alpha) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  for (let i = 0; i < count; i++) {
    const sx = x + rng.next() * w;
    const sy = y + rng.next() * h;
    const len = 8 + rng.next() * 26;
    const ang = (rng.next() - 0.5) * 0.5;
    ctx.strokeStyle = colors[Math.floor(rng.next() * colors.length) % colors.length];
    ctx.globalAlpha = alpha * (0.5 + rng.next());
    ctx.lineWidth = 1 + rng.next() * 2.5;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + Math.cos(ang) * len, sy + Math.sin(ang) * len);
    ctx.stroke();
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

function shadeRect(ctx, x, y, w, h, top, bottom) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

function paperGrain(ctx, rng, w, h) {
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  for (let i = 0; i < 2600; i++) {
    const v = 225 + Math.floor(rng.next() * 30);
    ctx.fillStyle = 'rgb(' + v + ',' + (v - 8) + ',' + (v - 30) + ')';
    ctx.globalAlpha = 0.05 + rng.next() * 0.05;
    ctx.fillRect(rng.next() * w, rng.next() * h, 1.6, 1.6);
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

function vignette(ctx, w, h) {
  const g = ctx.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, h * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(8,5,2,0.5)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}
