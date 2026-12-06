// TASK: the event queue. Sim pushes named events ("stamp", "paper", "thunder"); the audio
// synth drains them once a frame. Keeps sound out of the rules entirely.

function pushEvent(world, kind) {
  world.events.push({ kind, tick: world.tick });
}

function drainEvents(world) {
  const out = world.events;
  world.events = [];
  return out;
}
