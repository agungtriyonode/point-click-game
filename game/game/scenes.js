// TASK: scene setup — where Mara stands when the night begins, and the narration that
// opens the game the first time the title is clicked away.

const INTRO_LINE = 'Greyhaven’s last post office, eleven minutes to midnight. Mara has one letter left to send — and Elias, who keeps the key, remembers everything.';

function setupOpening(world) {
  world.player.x = 150;
  world.player.y = 478;
  world.player.tx = 150;
  world.player.ty = 478;
  world.player.face = 1;
}

function showOpening(world) {
  showNarration(world, INTRO_LINE);
}
