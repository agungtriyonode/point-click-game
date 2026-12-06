// TASK: the dialogue engine. A page is one speaker line plus optional choices; the choices
// Elias offers are rebuilt from the ledger every time, so what he will discuss is exactly
// what he remembers. Clicking completes a line instantly — nobody waits on typewriter text.

function showDialogue(world, speaker, text, choices) {
  world.mode = 'DIALOGUE';
  world.dialogue = { speaker, text, choices: choices || null, startTick: world.tick, skip: false };
  world.eliasPose = speaker === 'ELIAS' ? 'talk' : world.eliasPose;
}

function showNarration(world, text) {
  showDialogue(world, '', text, null);
}

function showElias(world, text, choices) {
  showDialogue(world, 'ELIAS', text, choices);
}

function closeDialogue(world) {
  world.dialogue = null;
  if (world.mode === 'DIALOGUE') world.mode = 'PLAY';
  world.eliasPose = 'idle';
}

// The choices on offer, in the order Elias would think of them. A cold Elias offers
// almost nothing: the drawer saw to that.
function visibleChoices(world) {
  const out = [];
  const mood = eliasMood(world);
  if (mood === 'COLD') {
    if (hasDeed(world, 'SNOOPED') && !hasDeed(world, 'APOLOGIZED')) out.push({ id: 'apologize', text: '“I’m sorry. About the drawer.”' });
    out.push({ id: 'leave', text: 'Leave him be' });
    return out;
  }
  if (hasItem(world, 'torn_letter') && !world.flags.SLOT_KNOWN) out.push({ id: 'show_letter', text: 'Show him the torn letter' });
  out.push({ id: 'listen', text: 'Listen to his story' });
  if (hasDeed(world, 'SNOOPED') && !hasDeed(world, 'APOLOGIZED')) out.push({ id: 'apologize', text: '“I’m sorry. About the drawer.”' });
  out.push({ id: 'ask', text: 'Ask about the last letter' });
  out.push({ id: 'leave', text: 'Leave' });
  return out;
}

function startEliasTalk(world) {
  showElias(world, pickEliasGreeting(world), visibleChoices(world));
}

function performChoice(world, choiceId) {
  world.actionCount += 1;
  if (world.cooldownActions > 0) world.cooldownActions -= 1;
  if (choiceId === 'leave') {
    closeDialogue(world);
    return;
  }
  if (choiceId === 'listen') {
    if (recordDeed(world, 'LISTENED')) showElias(world, ELIAS_LINES.story, visibleChoices(world));
    else showElias(world, ELIAS_LINES.storyHeard, visibleChoices(world));
    return;
  }
  if (choiceId === 'apologize') {
    recordDeed(world, 'APOLOGIZED');
    showElias(world, ELIAS_LINES.sorryAccepted, visibleChoices(world));
    return;
  }
  if (choiceId === 'ask') {
    showElias(world, ELIAS_LINES.askLastLetter, visibleChoices(world));
    return;
  }
  if (choiceId === 'show_letter') {
    showLetterAttempt(world);
    return;
  }
  closeDialogue(world);
}

// A click on a page with no choices: first click completes the line, second closes it.
function advanceDialogue(world) {
  const d = world.dialogue;
  if (!d || d.choices) return;
  const shown = d.skip ? d.text.length : Math.min(d.text.length, Math.floor((world.tick - d.startTick) / 2));
  if (shown < d.text.length) { d.skip = true; return; }
  closeDialogue(world);
}
