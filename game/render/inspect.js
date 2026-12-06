// TASK: the inspect card — a close look at one thing, large enough to read a torn address
// off an envelope corner. One click puts it away.

function drawInspectCard(ctx, world) {
  const card = world.inspect;
  if (!card) return;
  ctx.fillStyle = 'rgba(8,5,2,0.55)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const w = 520, h = 264, x = (VIEW_W - w) / 2, y = 108;
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = PALETTE.umberDark;
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, w, h);
  // The envelope corner itself, drawn big.
  ctx.save();
  ctx.translate(x + w / 2, y + 86);
  ctx.rotate(-0.06);
  ctx.fillStyle = '#efe3c8';
  ctx.fillRect(-150, -44, 300, 88);
  ctx.strokeStyle = '#8a744e';
  ctx.lineWidth = 2;
  ctx.strokeRect(-150, -44, 300, 88);
  ctx.beginPath(); ctx.moveTo(-150, -44); ctx.lineTo(0, 12); ctx.lineTo(150, -44); ctx.stroke();
  if (card.tag) drawText(ctx, card.tag, 0, -6, { size: 30, bold: true, color: '#5a4632', align: 'center', outline: false });
  ctx.restore();
  drawText(ctx, card.title.toUpperCase(), x + w / 2, y + 150, { size: 15, bold: true, color: PALETTE.umber, align: 'center', outline: false });
  drawWrapped(ctx, card.body, x + 36, y + 178, w - 72, 15, { color: '#3a2c1c', align: 'center' });
  drawText(ctx, '— click to put it back —', x + w / 2, y + h - 24, { size: 12, color: '#8a744e', align: 'center', outline: false });
}
