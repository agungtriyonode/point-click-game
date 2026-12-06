// TASK: keyboard state. SPACE (held) highlights every hotspot without changing any state;
// ESC closes a dialogue or card; ENTER counts as a click to advance text.

const keys = {
  highlight: false,
  escapePressed: false,
  advancePressed: false,
};

function bindKeys() {
  window.addEventListener('keydown', (ev) => {
    if (ev.code === 'Space') { keys.highlight = true; ev.preventDefault(); }
    if (ev.code === 'Escape') keys.escapePressed = true;
    if (ev.code === 'Enter') keys.advancePressed = true;
  });
  window.addEventListener('keyup', (ev) => {
    if (ev.code === 'Space') keys.highlight = false;
  });
}

function consumeKeys() {
  const out = { escape: keys.escapePressed, advance: keys.advancePressed };
  keys.escapePressed = false;
  keys.advancePressed = false;
  return out;
}
