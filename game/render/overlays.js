// TASK: the two full-screen cards — the title that opens the night, and the ending the
// ledger earned, with the deeds listed under it as the run's own summary.

function drawTitle(ctx, world) {
  ctx.fillStyle = 'rgba(10,6,3,0.72)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  drawItemIcon(ctx, 'brass_postmark', VIEW_W / 2, 128, 2.6);
  drawText(ctx, GAME_TITLE, VIEW_W / 2, 178, { size: 44, bold: true, color: PALETTE.ochrePale, align: 'center' });
  drawText(ctx, GAME_SUBTITLE, VIEW_W / 2, 232, { size: 16, color: PALETTE.cream, align: 'center' });
  drawWrapped(ctx, 'One letter never arrived. One keeper remembers everything you do. The storm gives you until midnight.', VIEW_W / 2 - 260, 286, 520, 16, { color: '#d8c9a4', align: 'center' });
  const pulse = 0.6 + 0.4 * Math.sin(world.tick / 18);
  ctx.globalAlpha = pulse;
  drawText(ctx, '— click to begin —', VIEW_W / 2, 356, { size: 17, bold: true, color: PALETTE.gold, align: 'center' });
  ctx.globalAlpha = 1;
}

function drawEnding(ctx, world) {
  const e = world.ending;
  if (!e) return;
  ctx.fillStyle = 'rgba(10,6,3,0.82)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  drawItemIcon(ctx, 'last_letter', VIEW_W / 2, 84, 2.2);
  drawText(ctx, e.title, VIEW_W / 2, 128, { size: 36, bold: true, color: PALETTE.ochrePale, align: 'center' });
  drawText(ctx, '— ' + e.kind + ' —', VIEW_W / 2, 172, { size: 15, bold: true, color: PALETTE.gold, align: 'center' });
  drawWrapped(ctx, e.body, VIEW_W / 2 - 300, 208, 600, 17, { color: PALETTE.cream, align: 'center' });
  let y = 330;
  drawText(ctx, 'THE LEDGER REMEMBERS:', VIEW_W / 2, y, { size: 13, bold: true, color: '#bfae8d', align: 'center' });
  y += 22;
  for (const d of world.deeds) {
    const mark = d.weight > 0 ? '+' + d.weight : String(d.weight);
    drawText(ctx, mark + '  ' + d.text, VIEW_W / 2, y, { size: 14, color: d.weight > 0 ? '#a8c686' : '#d98a76', align: 'center' });
    y += 20;
  }
  drawText(ctx, '— click to play again: the ledger remembers differently —', VIEW_W / 2, 500, { size: 13, color: '#bfae8d', align: 'center' });
}
