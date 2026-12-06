// TASK: the two silhouettes. Mara reads by her yellow raincoat and satchel; Elias by his
// cap, white beard and stillness. Both are plain shapes with a few stroke highlights —
// drawn per frame over the baked room, Elias's legs hidden by the counter front.

function drawMara(ctx, world) {
  const p = world.player;
  const x = p.x, feet = p.y;
  const bob = p.walking ? Math.abs(Math.sin(p.phase)) * 3 : Math.sin(world.tick / 30) * 0.8;
  const top = feet - 96 + bob;
  ctx.save();
  ctx.translate(x, 0);
  ctx.scale(p.face, 1);
  // Legs and boots, swinging while she walks.
  const swing = p.walking ? Math.sin(p.phase) * 9 : 0;
  ctx.fillStyle = '#2b2119';
  ctx.fillRect(-9 + swing * 0.4, feet - 26, 7, 22);
  ctx.fillRect(3 - swing * 0.4, feet - 26, 7, 22);
  ctx.fillStyle = '#17100b';
  ctx.fillRect(-11 + swing * 0.4, feet - 5, 11, 5);
  ctx.fillRect(2 - swing * 0.4, feet - 5, 11, 5);
  // The yellow raincoat: a bell from shoulders to knees, the game's one saturated shape.
  const g = ctx.createLinearGradient(0, top + 18, 0, feet - 20);
  g.addColorStop(0, '#e3b83c');
  g.addColorStop(1, '#c1922a');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-11, top + 20);
  ctx.lineTo(11, top + 20);
  ctx.lineTo(17, feet - 22);
  ctx.lineTo(-17, feet - 22);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,64,10,0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, top + 22); ctx.lineTo(0, feet - 24); ctx.stroke();
  // Satchel, slung on the hip.
  ctx.fillStyle = PALETTE.umber;
  ctx.fillRect(8, top + 44, 17, 20);
  ctx.fillStyle = PALETTE.ochrePale;
  ctx.fillRect(8, top + 44, 17, 5);
  // Head: short dark hair under the hood's rim.
  ctx.fillStyle = '#d9a37e';
  ctx.beginPath(); ctx.arc(0, top + 11, 10, 0, 7); ctx.fill();
  ctx.fillStyle = '#241a12';
  ctx.beginPath(); ctx.arc(0, top + 7, 10.5, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillRect(-10.5, top + 2, 21, 5);
  ctx.restore();
  // A soft shadow at her feet.
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(x, feet + 3, 20, 4, 0, 0, 7); ctx.fill();
}

function drawElias(ctx, world) {
  const x = 566, feet = 340;
  const talking = world.eliasPose === 'talk';
  const bob = talking ? Math.sin(world.tick / 6) * 1.6 : Math.sin(world.tick / 44) * 0.7;
  const top = feet - 150 + bob;
  const cold = eliasMood(world) === 'COLD';
  ctx.save();
  ctx.translate(x, 0);
  // Coat: a long grey-green column.
  const g = ctx.createLinearGradient(0, top + 30, 0, feet);
  g.addColorStop(0, '#4c5548');
  g.addColorStop(1, '#333b31');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-19, top + 34);
  ctx.lineTo(19, top + 34);
  ctx.lineTo(23, feet);
  ctx.lineTo(-23, feet);
  ctx.closePath();
  ctx.fill();
  // Arms resting on the counter; crossed when the ledger has made him cold.
  ctx.strokeStyle = '#3c443a';
  ctx.lineWidth = 8;
  ctx.beginPath();
  if (cold) {
    ctx.moveTo(-14, top + 52); ctx.lineTo(12, top + 66);
    ctx.moveTo(14, top + 52); ctx.lineTo(-12, top + 66);
  } else {
    ctx.moveTo(-15, top + 50); ctx.lineTo(-6, top + 92);
    ctx.moveTo(15, top + 50); ctx.lineTo(8, top + 92);
  }
  ctx.stroke();
  // Head: white beard first, then face, then the flat cap.
  ctx.fillStyle = '#ddd6c4';
  ctx.beginPath(); ctx.arc(0, top + 26, 13, 0, 7); ctx.fill();
  ctx.fillStyle = '#c99b76';
  ctx.beginPath(); ctx.arc(0, top + 16, 11, 0, 7); ctx.fill();
  ctx.fillStyle = '#ddd6c4';
  ctx.fillRect(-8, top + 20, 16, 12);
  ctx.fillStyle = '#2e2a24';
  ctx.fillRect(-13, top + 2, 26, 6);
  ctx.fillRect(-9, top - 3, 18, 6);
  ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath(); ctx.ellipse(x, feet + 3, 26, 4, 0, 0, 7); ctx.fill();
}
