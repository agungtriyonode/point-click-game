// TASK: what a click on a hotspot DOES — the verb dispatcher. Every hotspot answers LOOK
// (right click) and its primary verb (left click); carrying an item turns the click into
// a use of that item. Denials change nothing; deeds change everything.

function hitTestHotspots(x, y) {
  for (let i = HOTSPOTS.length - 1; i >= 0; i--) {
    if (pointInPoly(x, y, HOTSPOTS[i].poly)) return HOTSPOTS[i];
  }
  return null;
}

function verbsFor(world, hotspot) {
  if (world.selected) return 'use';
  return hotspot.primary;
}

function openInspect(world, title, body, tag) {
  world.mode = 'INSPECT';
  world.inspect = { title, body, tag };
}

function performVerb(world, hotspotId, verb, itemId) {
  world.actionCount += 1;
  if (world.cooldownActions > 0) world.cooldownActions -= 1;
  const f = world.flags;

  if (verb === 'look') return lookAt(world, hotspotId);

  if (hotspotId === 'elias') {
    if (itemId === 'torn_letter') { showLetterAttempt(world); return; }
    if (itemId) { showNarration(world, denialFor('elias')); return; }
    startEliasTalk(world);
    return;
  }

  if (itemId && !canUseItemOn(world, itemId, hotspotId)) {
    if (hotspotId === 'mail_slot') showNarration(world, NARRATION.slotWrongItem);
    else showNarration(world, denialFor(hotspotId));
    return;
  }

  if (hotspotId === 'sorting_desk') {
    if (itemId) { showNarration(world, denialFor(hotspotId)); return; }
    if (!f.deskTidied) {
      f.deskTidied = true;
      recordDeed(world, 'RETURNED_LETTERS');
      showNarration(world, NARRATION.deskTidy);
      pushEvent(world, 'paper');
    } else showNarration(world, NARRATION.deskTidyAgain);
    return;
  }

  if (hotspotId === 'rain_window') {
    if (itemId) { showNarration(world, denialFor(hotspotId)); return; }
    if (!f.windowLatched) {
      f.windowLatched = true;
      recordDeed(world, 'CLOSED_WINDOW');
      showNarration(world, NARRATION.windowLatch);
      pushEvent(world, 'creak');
    } else showNarration(world, NARRATION.windowLatchAgain);
    return;
  }

  if (hotspotId === 'town_map') {
    if (itemId === 'brass_postmark') {
      if (f.K_LIGHTHOUSE) showNarration(world, NARRATION.mapStamped);
      else if (!f.K_ADDRESS) showNarration(world, NARRATION.mapNoAddress);
      else {
        f.K_LIGHTHOUSE = true;
        showNarration(world, NARRATION.mapStamped);
        pushEvent(world, 'stamp');
      }
      return;
    }
    if (itemId) { showNarration(world, denialFor(hotspotId)); return; }
    showNarration(world, NARRATION.mapLook);
    return;
  }

  if (hotspotId === 'wall_clock') {
    if (itemId) { showNarration(world, denialFor(hotspotId)); return; }
    showNarration(world, NARRATION.clockLook);
    return;
  }

  if (hotspotId === 'drawer') {
    if (itemId) { showNarration(world, denialFor(hotspotId)); return; }
    if (!f.drawerOpened) {
      f.drawerOpened = true;
      f.K_LIGHTHOUSE = true;
      recordDeed(world, 'SNOOPED');
      showNarration(world, NARRATION.drawerOpen);
      pushEvent(world, 'creak');
    } else showNarration(world, NARRATION.drawerAgain);
    return;
  }

  if (hotspotId === 'mail_slot') {
    if (itemId === 'brass_key') {
      if (f.SLOT_KNOWN && !f.posted) {
        f.posted = true;
        removeItem(world, 'torn_letter');
        removeItem(world, 'brass_key');
        addItem(world, 'last_letter');
        showNarration(world, NARRATION.slotPosted);
        pushEvent(world, 'stamp');
        world.pendingEnding = true;
      } else showNarration(world, NARRATION.slotLocked);
      return;
    }
    if (itemId) { showNarration(world, NARRATION.slotWrongItem); return; }
    showNarration(world, NARRATION.slotLocked);
    return;
  }
}

function lookAt(world, hotspotId) {
  const f = world.flags;
  if (hotspotId === 'sorting_desk') {
    if (!f.K_ADDRESS) {
      f.K_ADDRESS = true;
      addItem(world, 'address_scrap');
      openInspect(world, 'Sorting Desk', NARRATION.deskLookFirst, '…NORTH PIER');
    } else showNarration(world, NARRATION.deskLookAgain);
    return;
  }
  if (hotspotId === 'rain_window') { showNarration(world, NARRATION.windowLook); return; }
  if (hotspotId === 'town_map') { showNarration(world, NARRATION.mapLook); return; }
  if (hotspotId === 'wall_clock') { showNarration(world, NARRATION.clockLook); return; }
  if (hotspotId === 'drawer') { showNarration(world, NARRATION.drawerLook); return; }
  if (hotspotId === 'mail_slot') { showNarration(world, NARRATION.slotLook); return; }
  if (hotspotId === 'elias') { showNarration(world, NARRATION.eliasLook); return; }
}
