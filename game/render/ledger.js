// TASK: the Memory Ledger panel — the game's signature, drawn on the room's wall at the
// top-right. It lists the deeds verbatim, shows trust as six pips, and names Elias's mood.
// The newest entry pulses once, so a deed landing is seen the moment it happens.

function drawMemoryLedger(ctx, world) {
  const r = LEDGER_RECT;
  ctx.fillStyle = 'rgba(16,11,6,0.88)';
  ctx.fillRect(r.x, r.y, r.w, r.h);
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  ctx.strokeRect(r.x, r.y, r.w, r.h);
  drawText(ctx, 'THE MEMORY LEDGER', r.x + 12, r.y + 8, { size: 14, bold: true, color: PALETTE.ochrePale });
  drawText(ctx, eliasMood(world), r.x + r.w - 12, r.y + 10, { size: 12, bold: true, color: PALETTE.gold, align: 'right' });
  ctx.strokeStyle = 'rgba(201,162,39,0.5)';
  ctx.beginPath(); ctx.moveTo(r.x + 10, r.y + 30); ctx.lineTo(r.x + r.w - 10, r.y + 30); ctx.stroke();

  if (!world.deeds.length) {
    drawWrapped(ctx, 'The ledger is blank. Elias is watching.', r.x + 12, r.y + 40, r.w - 24, 13, { color: '#bfae8d' });
  }
  let y = r.y + 38;
  const maxShown = 5;
  const deeds = world.deeds.slice(-maxShown);
  for (let i = 0; i < deeds.length; i++) {
    const d = deeds[i];
    const isNew = i === deeds.length - 1 && world.tick - (d.tick || 0) < 50;
    const mark = d.weight > 0 ? '+' + d.weight : String(d.weight);
    const color = d.weight > 0 ? '#a8c686' : '#d98a76';
    if (isNew) {
      ctx.fillStyle = 'rgba(201,162,39,0.18)';
      ctx.fillRect(r.x + 6, y - 2, r.w - 12, 30);
    }
    drawText(ctx, mark, r.x + 12, y, { size: 14, bold: true, color });
    y = drawWrapped(ctx, d.text, r.x + 42, y, r.w - 54, 13, { color: PALETTE.cream }) + 3;
  }

  // Trust, derived and drawn as pips from -2 to +3, and the mood it makes.
  const trust = trustLevel(world);
  const ty = r.y + r.h - 26;
  drawText(ctx, 'TRUST', r.x + 12, ty + 2, { size: 12, bold: true, color: '#bfae8d' });
  for (let i = 0; i < 6; i++) {
    const v = i - 2;
    const px = r.x + 66 + i * 15;
    let filled = v === 0;
    if (trust > 0 && v >= 1 && v <= trust) filled = true;
    if (trust < 0 && v <= -1 && v >= trust) filled = true;
    ctx.fillStyle = !filled ? 'rgba(239,227,200,0.18)' : v < 0 ? '#d98a76' : v === 0 ? PALETTE.cream : PALETTE.gold;
    ctx.beginPath(); ctx.arc(px, ty + 8, 5, 0, 7); ctx.fill();
  }
  drawText(ctx, 'deeds: ' + world.deeds.length, r.x + r.w - 12, ty + 2, { size: 11, color: '#bfae8d', align: 'right' });
}
