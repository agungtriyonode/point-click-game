// TASK: the room itself. drawRoomShapes paints everything that never moves into the baked
// scene; drawDynamicRoom paints the small stateful pieces each frame — the letters tidy
// or scattered, the map's pin, the drawer shut or open, the slot's keyhole.

function drawRoomShapes(ctx, rng) {
  // Wall and floor.
  shadeRect(ctx, 0, 0, VIEW_W, 428, '#4a3826', PALETTE.umber);
  brushStrokes(ctx, rng, 0, 0, VIEW_W, 428, ['#54402a', '#3c2c1c', '#5d4830'], 700, 0.1);
  shadeRect(ctx, 0, 428, VIEW_W, 112, '#2c2016', PALETTE.umberDark);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    const x = 30 + i * 140;
    ctx.beginPath(); ctx.moveTo(x, 428); ctx.lineTo(x - 18, 540); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(0, 424, VIEW_W, 5);
  // Wall panels.
  ctx.strokeStyle = 'rgba(20,12,6,0.5)';
  ctx.lineWidth = 3;
  for (const px of [330, 700]) { ctx.beginPath(); ctx.moveTo(px, 20); ctx.lineTo(px, 420); ctx.stroke(); }

  drawWindowShape(ctx, rng);
  drawMapShape(ctx, rng);
  drawClockShape(ctx, rng);
  drawDeskShape(ctx, rng);
  drawSlotCabinetShape(ctx, rng);
  drawCounterShape(ctx, rng);
}

function drawWindowShape(ctx, rng) {
  // The view: black sea, the pier, the lighthouse — painted dark against the storm.
  ctx.fillStyle = PALETTE.slateDeep;
  ctx.fillRect(356, 74, 128, 210);
  const g = ctx.createLinearGradient(0, 74, 0, 284);
  g.addColorStop(0, '#24333d');
  g.addColorStop(1, '#101c22');
  ctx.fillStyle = g;
  ctx.fillRect(356, 74, 128, 210);
  ctx.fillStyle = '#0a1418';
  ctx.fillRect(356, 218, 128, 66); // sea
  ctx.fillStyle = '#06090b';
  ctx.fillRect(356, 208, 74, 12); // pier
  for (let i = 0; i < 5; i++) ctx.fillRect(362 + i * 15, 218, 4, 16);
  // Lighthouse on its rock, right of the pier.
  ctx.fillStyle = '#0a0f12';
  ctx.beginPath(); ctx.moveTo(438, 226); ctx.lineTo(452, 196); ctx.lineTo(478, 196); ctx.lineTo(486, 226); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#131a1e';
  ctx.fillRect(456, 158, 10, 40);
  ctx.fillStyle = '#e8d9a0';
  ctx.fillRect(458, 148, 6, 8); // its one slow eye
  brushStrokes(ctx, rng, 356, 74, 128, 210, ['#2e4149', '#1a2830'], 90, 0.12);
  // Frame.
  ctx.strokeStyle = PALETTE.umberDark;
  ctx.lineWidth = 10;
  ctx.strokeRect(351, 69, 138, 220);
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(420, 72); ctx.lineTo(420, 286); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(354, 178); ctx.lineTo(486, 178); ctx.stroke();
}

function drawMapShape(ctx, rng) {
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(514, 48, 104, 128);
  ctx.strokeStyle = PALETTE.umberDark;
  ctx.lineWidth = 4;
  ctx.strokeRect(514, 48, 104, 128);
  // A coastline in ink, with string between two pins.
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(522, 164); ctx.bezierCurveTo(548, 122, 536, 100, 566, 82); ctx.bezierCurveTo(588, 68, 596, 72, 610, 62);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(110,47,38,0.7)';
  ctx.beginPath(); ctx.moveTo(540, 140); ctx.lineTo(592, 76); ctx.stroke();
  ctx.fillStyle = PALETTE.darkRed;
  ctx.beginPath(); ctx.arc(540, 140, 4, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(592, 76, 4, 0, 7); ctx.fill();
  brushStrokes(ctx, rng, 514, 48, 104, 128, ['#d8c69c', '#c9b586'], 60, 0.15);
  drawText(ctx, 'GREYHAVEN', 566, 156, { size: 11, bold: true, color: '#4a3826', align: 'center', outline: false });
}

function drawClockShape(ctx, rng) {
  ctx.fillStyle = PALETTE.umberDark;
  ctx.beginPath(); ctx.arc(668, 104, 36, 0, 7); ctx.fill();
  ctx.fillStyle = PALETTE.paper;
  ctx.beginPath(); ctx.arc(668, 104, 30, 0, 7); ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(668, 104); ctx.lineTo(668, 84); ctx.stroke(); // eleven
  ctx.beginPath(); ctx.moveTo(668, 104); ctx.lineTo(686, 110); ctx.stroke(); // to midnight
  brushStrokes(ctx, rng, 640, 76, 56, 56, ['#d8c69c'], 16, 0.2);
}

function drawDeskShape(ctx, rng) {
  // Sorting desk, left foreground: a broad table with pigeonholes behind it.
  ctx.fillStyle = '#2e2013';
  ctx.fillRect(64, 240, 264, 52);
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = 'rgba(12,8,4,0.6)';
    ctx.lineWidth = 2;
    ctx.strokeRect(72 + i * 43, 248, 36, 36);
  }
  shadeRect(ctx, 48, 292, 296, 26, '#5d4630', '#4a3620'); // tabletop
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(56, 318, 280, 110);
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.fillRect(56, 318, 280, 8);
  brushStrokes(ctx, rng, 48, 240, 296, 188, ['#66502f', '#33241a', '#715a36'], 260, 0.1);
}

function drawSlotCabinetShape(ctx, rng) {
  // The iron cabinet under the window, with its brass slot.
  shadeRect(ctx, 352, 306, 84, 136, '#37474c', '#222f33');
  ctx.strokeStyle = '#10181b';
  ctx.lineWidth = 4;
  ctx.strokeRect(352, 306, 84, 136);
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(366, 330, 56, 10);
  ctx.fillStyle = '#0c0f10';
  ctx.fillRect(370, 334, 48, 3);
  brushStrokes(ctx, rng, 352, 306, 84, 136, ['#41545a', '#2a383d'], 90, 0.14);
}

function drawCounterShape(ctx, rng) {
  // Counter across the middle-right; Elias stands behind it. Only the top rail is baked —
  // the front is drawn per frame, over his legs, by drawCounterFront.
  shadeRect(ctx, 462, 296, 246, 16, '#66502f', '#54402a');
  ctx.fillStyle = '#241a10';
  ctx.fillRect(462, 292, 246, 5);
  // The counter lamp: the room's warm focal point, beside Elias.
  ctx.fillStyle = PALETTE.umberDark;
  ctx.fillRect(648, 262, 6, 34);
  ctx.fillStyle = PALETTE.ochrePale;
  ctx.beginPath(); ctx.moveTo(636, 262); ctx.lineTo(666, 262); ctx.lineTo(658, 240); ctx.lineTo(644, 240); ctx.closePath(); ctx.fill();
}

function drawCounterFront(ctx, world) {
  shadeRect(ctx, 462, 312, 246, 120, '#4a3620', '#33241a');
  ctx.strokeStyle = 'rgba(12,8,4,0.55)';
  ctx.lineWidth = 3;
  for (const px of [524, 586, 648]) { ctx.beginPath(); ctx.moveTo(px, 318); ctx.lineTo(px, 426); ctx.stroke(); }
  // The drawer in the counter front: shut, or hanging open on its secret.
  if (world.flags.drawerOpened) {
    ctx.fillStyle = '#17100a';
    ctx.fillRect(502, 350, 80, 50);
    ctx.fillStyle = '#5d4630';
    ctx.fillRect(498, 392, 88, 14);
    ctx.fillStyle = PALETTE.paper;
    ctx.fillRect(516, 360, 44, 26); // the folded coast chart
  } else {
    ctx.strokeStyle = '#17100a';
    ctx.lineWidth = 3;
    ctx.strokeRect(502, 350, 80, 50);
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath(); ctx.arc(542, 375, 4, 0, 7); ctx.fill();
  }
}

// Per-frame stateful details that sit behind the characters.
function drawDynamicRoom(ctx, world) {
  // Letters on the sorting desk: a scattered storm of them, or one tied pile.
  if (world.flags.deskTidied) {
    ctx.fillStyle = PALETTE.paper;
    ctx.fillRect(120, 288, 74, 10);
    ctx.fillRect(124, 280, 66, 9);
    ctx.strokeStyle = PALETTE.darkRed;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(157, 278); ctx.lineTo(157, 300); ctx.stroke();
  } else {
    const rng = createRng(4242);
    for (let i = 0; i < 12; i++) {
      ctx.save();
      const x = 70 + rng.next() * 230;
      const y = 284 + rng.next() * 16;
      ctx.translate(x, y);
      ctx.rotate((rng.next() - 0.5) * 0.9);
      ctx.fillStyle = i % 3 ? PALETTE.paper : '#d9c9a4';
      ctx.fillRect(-22, -7, 44, 14);
      ctx.restore();
    }
  }
  // The map's second pin appears when the postmark has named its lighthouse.
  if (world.flags.K_LIGHTHOUSE) {
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath(); ctx.arc(592, 76, 6, 0, 7); ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    drawText(ctx, 'NORTH PIER LIGHT', 566, 90, { size: 9, bold: true, color: '#4a3826', align: 'center', outline: false });
  }
  // The slot's keyhole glows once Elias has spoken of the key.
  if (world.flags.SLOT_KNOWN && !world.flags.posted) {
    ctx.fillStyle = 'rgba(201,162,39,0.85)';
    ctx.beginPath(); ctx.arc(394, 372, 5, 0, 7); ctx.fill();
  }
  if (world.flags.posted) {
    ctx.fillStyle = PALETTE.paper;
    ctx.fillRect(378, 322, 32, 20); // the last letter, half in the slot
  }
}
