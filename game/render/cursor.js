// TASK: the drawn cursor — the native pointer is hidden over the canvas, so this is the
// only cursor a screenshot can show. Its shape names the verb that will answer the click,
// and its label names the hotspot: LOOK · Sorting Desk, TALK · Elias, and so on.

function drawArrowShape(ctx) {
  ctx.fillStyle = PALETTE.cream;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(0, 17); ctx.lineTo(5, 13); ctx.lineTo(8, 20); ctx.lineTo(11, 18); ctx.lineTo(8, 11); ctx.lineTo(13, 11);
  ctx.closePath(); ctx.fill(); ctx.stroke();
}

function drawMagnifierShape(ctx) {
  ctx.strokeStyle = PALETTE.cream;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(7, 7, 6, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(11, 11); ctx.lineTo(17, 17); ctx.stroke();
}

function drawSpeechShape(ctx) {
  ctx.fillStyle = PALETTE.cream;
  ctx.beginPath();
  ctx.moveTo(1, 1); ctx.lineTo(19, 1); ctx.lineTo(19, 12); ctx.lineTo(8, 12); ctx.lineTo(4, 17); ctx.lineTo(4, 12); ctx.lineTo(1, 12);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  for (const dx of [5, 10, 15]) { ctx.beginPath(); ctx.arc(dx, 6.5, 1.4, 0, 7); ctx.fill(); }
}

function drawHandShape(ctx) {
  ctx.fillStyle = PALETTE.cream;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(4, 18);
  ctx.lineTo(4, 8); ctx.lineTo(7, 8); ctx.lineTo(7, 3); ctx.lineTo(10, 3); ctx.lineTo(10, 7);
  ctx.lineTo(13, 7); ctx.lineTo(13, 4); ctx.lineTo(16, 4); ctx.lineTo(16, 9);
  ctx.lineTo(19, 10); ctx.lineTo(17, 18);
  ctx.closePath(); ctx.fill(); ctx.stroke();
}

function cursorLabel(world, spot) {
  if (!spot) return world.selected ? 'Use ' + ITEMS[world.selected].name : '';
  const verb = world.selected ? 'USE' : spot.primary.toUpperCase();
  return verb + ' · ' + spot.label;
}

function drawCursor(ctx, world) {
  if (!pointer.inside || world.mode === 'TITLE') return;
  const x = pointer.x, y = pointer.y;
  const spot = world.mode === 'PLAY' ? hitTestHotspots(x, y) : null;
  ctx.save();
  ctx.translate(x, y);
  if (world.selected && world.mode === 'PLAY') {
    drawItemIcon(ctx, world.selected, 8, 8, 0.8);
    if (spot && !canUseItemOn(world, world.selected, spot.id)) {
      ctx.strokeStyle = '#d95f4b';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(8, 8, 13, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-1, 17); ctx.lineTo(17, -1); ctx.stroke();
    }
  } else if (spot) {
    const verb = spot.primary;
    if (verb === 'talk') drawSpeechShape(ctx);
    else if (verb === 'look') drawMagnifierShape(ctx);
    else drawHandShape(ctx);
  } else {
    drawArrowShape(ctx);
  }
  ctx.restore();
  const label = world.mode === 'PLAY' ? cursorLabel(world, spot) : '';
  if (label) {
    setType(ctx, 13, true);
    const w = ctx.measureText(label).width + 14;
    const lx = Math.min(x + 18, VIEW_W - w - 4);
    ctx.fillStyle = 'rgba(14,9,5,0.88)';
    ctx.fillRect(lx, y - 24, w, 20);
    drawText(ctx, label, lx + 7, y - 21, { size: 13, bold: true, color: PALETTE.ochrePale });
  }
}
