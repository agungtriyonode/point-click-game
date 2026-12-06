// TASK: the heads-up layer — the objective line at top-left, the inventory strip along
// the bottom with its drawn icons, and the SPACE highlight that outlines every hotspot
// without touching a single flag of state.

function drawItemIcon(ctx, itemId, cx, cy, s) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  if (itemId === 'torn_letter' || itemId === 'last_letter') {
    ctx.fillStyle = PALETTE.paper;
    ctx.fillRect(-16, -10, 32, 20);
    ctx.strokeStyle = PALETTE.umber;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-16, -10); ctx.lineTo(0, 2); ctx.lineTo(16, -10); ctx.stroke();
    if (itemId === 'torn_letter') {
      ctx.strokeStyle = PALETTE.darkRed;
      ctx.beginPath(); ctx.moveTo(-3, -10); ctx.lineTo(2, -2); ctx.lineTo(-2, 4); ctx.lineTo(3, 10); ctx.stroke();
    } else {
      ctx.fillStyle = PALETTE.darkRed;
      ctx.fillRect(8, -8, 6, 6);
    }
  } else if (itemId === 'brass_postmark') {
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath(); ctx.arc(0, 0, 12, 0, 7); ctx.fill();
    ctx.fillStyle = PALETTE.umberDark;
    ctx.beginPath(); ctx.arc(0, 0, 9, 0, 7); ctx.fill();
    ctx.fillStyle = PALETTE.ochrePale;
    ctx.fillRect(-2, -6, 4, 8); // the lighthouse on its face
    ctx.fillRect(-5, 3, 10, 2);
  } else if (itemId === 'address_scrap') {
    ctx.fillStyle = '#d9c9a4';
    ctx.beginPath();
    ctx.moveTo(-13, -9); ctx.lineTo(13, -9); ctx.lineTo(9, 9); ctx.lineTo(-11, 7); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5a4632';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-8, -3); ctx.lineTo(8, -3); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-8, 2); ctx.lineTo(5, 2); ctx.stroke();
  } else if (itemId === 'brass_key') {
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(-7, -4, 6, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-2, 1); ctx.lineTo(11, 12); ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(7, 8); ctx.lineTo(12, 5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(10, 11); ctx.lineTo(15, 8); ctx.stroke();
  }
  ctx.restore();
}

function drawInventoryBar(ctx, world) {
  const r = INVENTORY_RECT;
  ctx.fillStyle = 'rgba(14,9,5,0.92)';
  ctx.fillRect(r.x, r.y, r.w, r.h);
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(r.x, r.y, r.w, 2);
  world.uiSlots = [];
  for (let i = 0; i < 5; i++) {
    const rect = { x: 10 + i * 70, y: r.y + 6, w: 60, h: 38 };
    const itemId = world.inventory[i] || null;
    ctx.fillStyle = 'rgba(239,227,200,0.06)';
    ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
    ctx.strokeStyle = world.selected && world.selected === itemId ? PALETTE.gold : 'rgba(239,227,200,0.25)';
    ctx.lineWidth = world.selected === itemId ? 2.5 : 1.2;
    ctx.strokeRect(rect.x, rect.y, rect.w, rect.h);
    if (itemId) {
      drawItemIcon(ctx, itemId, rect.x + rect.w / 2, rect.y + rect.h / 2, 0.95);
      if (world.newItem === itemId) {
        ctx.fillStyle = PALETTE.darkRed;
        ctx.fillRect(rect.x + rect.w - 26, rect.y - 6, 28, 13);
        drawText(ctx, 'NEW', rect.x + rect.w - 12, rect.y - 5, { size: 10, bold: true, align: 'center', outline: false });
      }
    }
    world.uiSlots.push({ itemId, rect });
  }
  drawText(ctx, world.selected ? 'Carrying: ' + ITEMS[world.selected].name + ' — click a place to use it' : 'Left click: walk / use · Right click: look · SPACE: hotspots', 372, r.y + 16, { size: 13, color: '#bfae8d' });
}

function drawObjective(ctx, world) {
  if (world.mode === 'TITLE' || world.mode === 'ENDING') return;
  const r = OBJECTIVE_RECT;
  ctx.fillStyle = 'rgba(16,11,6,0.78)';
  ctx.fillRect(r.x, r.y, r.w, r.h);
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(r.x, r.y, 3, r.h);
  drawWrapped(ctx, objectiveText(world), r.x + 12, r.y + 6, r.w - 20, 13, { color: PALETTE.cream });
}

function drawHotspotHighlights(ctx, world) {
  ctx.save();
  ctx.strokeStyle = 'rgba(217,178,106,0.95)';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  for (const h of HOTSPOTS) {
    ctx.beginPath();
    ctx.moveTo(h.poly[0].x, h.poly[0].y);
    for (let i = 1; i < h.poly.length; i++) ctx.lineTo(h.poly[i].x, h.poly[i].y);
    ctx.closePath();
    ctx.stroke();
    const cx = h.poly.reduce((s, p) => s + p.x, 0) / h.poly.length;
    drawText(ctx, h.label.toUpperCase(), cx, h.poly[0].y - 18, { size: 12, bold: true, align: 'center', color: PALETTE.ochrePale });
  }
  ctx.restore();
}
