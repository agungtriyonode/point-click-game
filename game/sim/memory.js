// TASK: THE MEMORY LEDGER itself. Deeds are recorded once; trust is DERIVED from the deed
// list every time it is asked for — never stored — so the ledger Elias reads from is the
// very list the player sees on the wall.

function recordDeed(world, deedId) {
  const def = DEEDS[deedId];
  if (!def) return false;
  if (def.once && hasDeed(world, deedId)) return false;
  world.deeds.push({ id: deedId, weight: def.weight, text: def.text, action: world.actionCount, tick: world.tick });
  pushEvent(world, 'deed');
  return true;
}

function hasDeed(world, deedId) {
  return world.deeds.some((d) => d.id === deedId);
}

function trustLevel(world) {
  let sum = 0;
  for (const d of world.deeds) sum += d.weight;
  return clampNum(sum, TRUST_MIN, TRUST_MAX);
}

function eliasMood(world) {
  const t = trustLevel(world);
  if (t <= -1) return 'COLD';
  if (t === 0) return 'WARY';
  if (t === 1) return 'OPEN';
  return 'TRUSTING';
}

function topDeed(world) {
  return world.deeds.length ? world.deeds[world.deeds.length - 1] : null;
}

// The greeting Elias opens with, chosen by the ledger's loudest entry — snooping outranks kindness.
function pickEliasGreeting(world) {
  if (hasDeed(world, 'SNOOPED') && !hasDeed(world, 'APOLOGIZED')) return GREETINGS.snooped;
  if (eliasMood(world) === 'TRUSTING') return GREETINGS.trusting;
  if (hasDeed(world, 'RETURNED_LETTERS')) return GREETINGS.returned;
  if (hasDeed(world, 'CLOSED_WINDOW')) return GREETINGS.window;
  return GREETINGS.plain;
}
