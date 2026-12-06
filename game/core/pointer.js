// TASK: pointer state for the canvas: position in game coordinates, buttons, and the
// one-frame click events the fixed loop consumes. The cursor itself is drawn by render/cursor.js.

const pointer = {
  x: 480, y: 300,
  inside: false,
  leftClicked: false,
  rightClicked: false,
  down: false,
};

function bindPointer(canvas, scaleOf) {
  const toGame = (ev) => {
    const rect = canvas.getBoundingClientRect();
    const s = scaleOf();
    pointer.x = (ev.clientX - rect.left) / s;
    pointer.y = (ev.clientY - rect.top) / s;
    pointer.inside = pointer.x >= 0 && pointer.x <= VIEW_W && pointer.y >= 0 && pointer.y <= VIEW_H;
  };
  canvas.addEventListener('pointermove', toGame);
  canvas.addEventListener('pointerdown', (ev) => {
    toGame(ev);
    pointer.down = true;
    if (ev.button === 0) pointer.leftClicked = true;
    if (ev.button === 2) pointer.rightClicked = true;
  });
  window.addEventListener('pointerup', () => { pointer.down = false; });
  canvas.addEventListener('pointerleave', () => { pointer.inside = false; });
  canvas.addEventListener('contextmenu', (ev) => ev.preventDefault());
}

function consumeClicks() {
  const out = { left: pointer.leftClicked, right: pointer.rightClicked };
  pointer.leftClicked = false;
  pointer.rightClicked = false;
  return out;
}
