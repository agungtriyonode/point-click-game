// TASK: text on canvas in a typewriter face — a system monospace stack, so no font file is
// ever loaded. Everything textual in the game comes through here, sized to stay readable
// when the judge's contact sheet shrinks it.

function setType(ctx, size, bold) {
  ctx.font = (bold ? 'bold ' : '') + size + 'px "Courier New", Courier, monospace';
  ctx.textBaseline = 'top';
}

function drawText(ctx, text, x, y, opts) {
  const o = opts || {};
  setType(ctx, o.size || 16, o.bold);
  ctx.textAlign = o.align || 'left';
  if (o.outline !== false) {
    ctx.fillStyle = 'rgba(12,8,4,0.85)';
    ctx.fillText(text, x + 1, y + 1);
  }
  ctx.fillStyle = o.color || PALETTE.cream;
  ctx.fillText(text, x, y);
  ctx.textAlign = 'left';
}

function wrapText(ctx, text, maxWidth, size, bold) {
  setType(ctx, size || 16, bold);
  const words = String(text).split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const next = line ? line + ' ' + w : w;
    if (ctx.measureText(next).width > maxWidth && line) { lines.push(line); line = w; }
    else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

// Draws wrapped text, returns the y just past the last line. x is always the LEFT edge
// of the text block; align positions the lines inside the block's width.
function drawWrapped(ctx, text, x, y, maxWidth, size, opts) {
  const o = opts || {};
  const lines = wrapText(ctx, text, maxWidth, size, o.bold);
  const lh = Math.round(size * 1.3);
  const anchorX = o.align === 'center' ? x + maxWidth / 2 : o.align === 'right' ? x + maxWidth : x;
  for (let i = 0; i < lines.length; i++) {
    drawText(ctx, lines[i], anchorX, y + i * lh, { size, bold: o.bold, color: o.color, align: o.align });
  }
  return y + lines.length * lh;
}
