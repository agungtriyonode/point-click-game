// TASK: the four screenshot stagings. Each one drives the REAL sim — deeds recorded with
// recordDeed, the card opened with lookAt, the talk opened with startEliasTalk — then the
// page freezes one rendered frame and flags itself ready. Nothing here is composited.

function shotCover(world) {
  world.flags.deskTidied = true;
  world.flags.windowLatched = true;
  recordDeed(world, 'RETURNED_LETTERS');
  recordDeed(world, 'CLOSED_WINDOW');
  world.player.x = 92; world.player.y = 470; world.player.face = 1;
  showElias(world, GREETINGS.returned, null);
  world.dialogue.skip = true;
}

function shotAddress(world) {
  world.player.x = 196; world.player.y = 452; world.player.face = -1;
  lookAt(world, 'sorting_desk');
}

function shotRemembers(world) {
  world.flags.drawerOpened = true;
  world.flags.K_LIGHTHOUSE = true;
  recordDeed(world, 'SNOOPED');
  world.player.x = 92; world.player.y = 470; world.player.face = 1;
  startEliasTalk(world);
  world.dialogue.skip = true;
}

function shotPostmark(world) {
  recordDeed(world, 'RETURNED_LETTERS');
  recordDeed(world, 'CLOSED_WINDOW');
  recordDeed(world, 'LISTENED');
  world.flags.K_ADDRESS = true;
  world.flags.K_LIGHTHOUSE = true;
  world.flags.SLOT_KNOWN = true;
  world.flags.posted = true;
  world.flags.deskTidied = true;
  world.flags.windowLatched = true;
  world.inventory = ['brass_postmark', 'address_scrap', 'last_letter'];
  world.player.x = 430; world.player.y = 464; world.player.face = -1;
  world.ending = endingFor(world);
  world.mode = 'ENDING';
}

const SHOT_SCRIPTS = {
  cover: shotCover,
  address: shotAddress,
  remembers: shotRemembers,
  postmark: shotPostmark,
};
