// TASK: small geometry helpers shared by sim and render: clamping, distance, polygon tests.

function clampNum(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerpNum(a, b, t) {
  return a + (b - a) * t;
}

function dist2d(ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  return Math.sqrt(dx * dx + dy * dy);
}

function pointInRect(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

function pointInPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x, yi = poly[i].y;
    const xj = poly[j].x, yj = poly[j].y;
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function clampToPoly(x, y, poly) {
  if (pointInPoly(x, y, poly)) return { x, y };
  let best = null;
  let bestD = Infinity;
  for (let i = 0; i < 40; i++) {
    for (let j = 0; j < 40; j++) {
      const px = 24 + ((724 - 24) * i) / 39;
      const py = 428 + ((522 - 428) * j) / 39;
      if (!pointInPoly(px, py, poly)) continue;
      const d = dist2d(x, y, px, py);
      if (d < bestD) { bestD = d; best = { x: px, y: py }; }
    }
  }
  return best || { x: poly[0].x, y: poly[0].y };
}
