// TASK: the deeds of the Memory Ledger. Trust is never stored — it is summed from this table
// over the deeds a run has recorded, so the ledger on screen is exactly what drives Elias.

const DEEDS = {
  RETURNED_LETTERS: { id: 'RETURNED_LETTERS', weight: 2, once: true, text: 'You returned the scattered letters.' },
  CLOSED_WINDOW: { id: 'CLOSED_WINDOW', weight: 1, once: true, text: 'You latched the rattling window.' },
  LISTENED: { id: 'LISTENED', weight: 1, once: true, text: 'You listened to his story.' },
  APOLOGIZED: { id: 'APOLOGIZED', weight: 1, once: true, text: 'You said sorry. He noticed.' },
  SNOOPED: { id: 'SNOOPED', weight: -2, once: true, text: 'You opened his drawer unasked.' },
  PUSHED_TOO_EARLY: { id: 'PUSHED_TOO_EARLY', weight: -1, once: true, text: 'You pushed him too early.' },
};

const TRUST_MIN = -2;
const TRUST_MAX = 3;
