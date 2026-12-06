// TASK: the puzzle's state machine, read off the world's flags and the derived trust.
// S0 start · S1 address found · S2 origin proven · S3 the slot's secret · S4 posted.
// Also the anti-brute-force rules: a wrong showing costs standing once, then only time.

function currentStep(world) {
  const f = world.flags;
  if (f.posted) return 4;
  if (f.SLOT_KNOWN) return 3;
  if (f.K_LIGHTHOUSE) return 2;
  if (f.K_ADDRESS) return 1;
  return 0;
}

function objectiveText(world) {
  return STEPS[currentStep(world)];
}

function nextHint(world) {
  return HINT_LADDER[currentStep(world)];
}

// The one moment the whole game turns on: Mara shows Elias the torn letter.
function showLetterAttempt(world) {
  const f = world.flags;
  if (world.cooldownActions > 0) {
    showElias(world, ELIAS_LINES.cooldown, null);
    return 'cooldown';
  }
  if (trustLevel(world) >= 2 && f.K_ADDRESS && f.K_LIGHTHOUSE && !f.SLOT_KNOWN) {
    f.SLOT_KNOWN = true;
    addItem(world, 'brass_key');
    showElias(world, ELIAS_LINES.showSuccess, null);
    pushEvent(world, 'stamp');
    return 'success';
  }
  world.wrongShows += 1;
  if (world.wrongShows === 1) recordDeed(world, 'PUSHED_TOO_EARLY');
  if (world.wrongShows >= 3) world.cooldownActions = 2;
  showElias(world, eliasMood(world) === 'COLD' ? ELIAS_LINES.showCold : ELIAS_LINES.showTooEarly, null);
  return 'refused';
}

// Which ending the ledger has earned by the time the letter drops.
function endingFor(world) {
  if (hasDeed(world, 'SNOOPED')) return ENDINGS.SCARRED;
  if (trustLevel(world) >= 3) return ENDINGS.WARM;
  return ENDINGS.CAUTIOUS;
}

// The valid item-on-target pairs. Everything else is a denial with its own line.
function canUseItemOn(world, itemId, hotspotId) {
  if (itemId === 'brass_postmark' && hotspotId === 'town_map') return true;
  if (itemId === 'brass_key' && hotspotId === 'mail_slot') return true;
  if (itemId === 'torn_letter' && hotspotId === 'elias') return true;
  return false;
}

function denialFor(hotspotId) {
  if (hotspotId === 'sorting_desk') return DENIALS.deskItem;
  if (hotspotId === 'rain_window') return DENIALS.windowItem;
  if (hotspotId === 'town_map') return DENIALS.mapItem;
  if (hotspotId === 'wall_clock') return DENIALS.clockItem;
  if (hotspotId === 'elias') return DENIALS.eliasItem;
  return DENIALS.genericItem;
}
