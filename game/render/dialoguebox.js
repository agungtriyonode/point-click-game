// TASK: the dialogue box — speaker tag, typewriter line (a click completes it at once),
// and the choice list Elias offers, whose rects are published for the click handler.

function dialogueShownChars(world) {
  const d = world.dialogue;
  if (!d) return 0;
  if (d.skip) return d.text.length;
  return Math.min(d.text.length, world.tick - d.startTick);
}

function drawDialogue(ctx, world) {
  const d = world.dialogue;
  if (!d) { world.uiChoices = null; return; }
  const choices = d.choices || [];
  const boxH = 74 + choices.length * 24;
  const x = DIALOGUE_RECT.x, y = DIALOGUE_RECT.y + (DIALOGUE_RECT.h - boxH) + 6, w = DIALOGUE_RECT.w;
  ctx.fillStyle = 'rgba(14,9,5,0.94)';
  ctx.fillRect(x, y, w, boxH);
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, boxH);
  if (d.speaker) {
    ctx.fillStyle = PALETTE.gold;
    ctx.fillRect(x + 10, y - 11, 74, 20);
    drawText(ctx, d.speaker, x + 47, y - 8, { size: 13, bold: true, color: PALETTE.ink, align: 'center', outline: false });
  }
  const shown = d.text.slice(0, dialogueShownChars(world));
  drawWrapped(ctx, shown, x + 16, y + 12, w - 32, 16, { color: PALETTE.cream });
  world.uiChoices = [];
  let cy = y + boxH - choices.length * 24 - 4;
  for (const c of choices) {
    const rect = { x: x + 10, y: cy, w: w - 20, h: 22 };
    const hover = pointer.inside && pointInRect(pointer.x, pointer.y, rect);
    if (hover) {
      ctx.fillStyle = 'rgba(201,162,39,0.22)';
      ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
    }
    drawText(ctx, '▸ ' + c.text, rect.x + 8, cy + 3, { size: 14, bold: hover, color: hover ? PALETTE.ochrePale : '#d8c9a4' });
    world.uiChoices.push({ id: c.id, rect });
    cy += 24;
  }
  if (!choices.length && dialogueShownChars(world) >= d.text.length) {
    drawText(ctx, '▼', x + w - 26, y + boxH - 22, { size: 13, color: PALETTE.ochrePale });
  }
}
