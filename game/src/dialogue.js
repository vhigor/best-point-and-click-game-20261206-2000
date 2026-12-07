// Dialogue: every spoken line, the typewriter that reveals it, and the
// little memory Barnaby the cat keeps of what the player has done.

import { hasItem, ITEM_KEY, ITEM_MATCHES, ITEM_OIL } from './state.js';

export const INTRO_LINE =
  'The storm is coming and the lighthouse lamp is dark. I must light it before the Albatross reaches the rocks.';

// Say a line: reset the typewriter and announce it for screen readers.
export function say(state, speaker, line) {
  state.speaker = speaker;
  state.line = line;
  state.lineShown = 0;
  state.lineFull = false;
  const status = document.getElementById('status');
  if (status) status.textContent = `${speaker}: ${line}`;
}

// Advance the typewriter by dt seconds; returns true while still typing.
export function advanceDialogue(state, dt) {
  if (state.lineFull) return false;
  state.lineShown += dt * 46; // characters per second
  if (state.lineShown >= state.line.length) {
    state.lineShown = state.line.length;
    state.lineFull = true;
  }
  return true;
}

// Finish the current line at once (a click while typing).
export function finishDialogue(state) {
  state.lineShown = state.line.length;
  state.lineFull = true;
}

export function currentLine(state) {
  return state.line.slice(0, Math.floor(state.lineShown));
}

// What Mira says when she examines a hotspot with empty hands.
export function examineLine(state, hotspotId) {
  switch (hotspotId) {
    case 'lantern':
      if (state.lanternLit) return 'The lantern burns bright. Its beam is cutting through the storm now.';
      if (state.lanternOiled) return 'The lantern is full of oil. One match and it will burn.';
      return 'The brass lantern is cold and empty. Father always said: oil first, then flame.';
    case 'chest':
      if (state.chestOpen) return 'The chest stands open. Inside, only Father\u2019s old sea charts now.';
      return 'The old sea chest is locked tight. The brass key should fit it.';
    case 'window':
      if (state.won) return 'Through the window: the Albatross turning safe toward the harbour lights.';
      return 'Through the round window, the Albatross fights the waves. No light guides her in.';
    case 'cat':
      return 'Barnaby the cat, keeper of this cottage long before me.';
    default:
      return 'Nothing more to see here.';
  }
}

// Barnaby remembers: his replies change with the story and with how often
// the player has talked to him.
export function catLine(state) {
  state.catChats += 1;
  if (state.won) return 'Mrrp. Barnaby purrs and headbutts your hand. He knew you would do it.';
  if (state.lanternLit) return 'Mrrp! Barnaby watches the beam sweep the sea, tail high.';
  if (state.chestOpen && state.catChats > 1) {
    return 'Mrrp. Barnaby sniffs the oil can and flicks his tail: hurry, the ship is waiting.';
  }
  if (state.catChats === 1) return 'Mrrp. Barnaby blinks slowly. He has seen many keepers come and go.';
  return 'Mrrp. Barnaby yawns, unimpressed, and curls tighter around the warm chest.';
}

// Hints that steer the player without solving the puzzle for them.
export function hintFor(state, itemId, hotspotId) {
  if (itemId === ITEM_KEY && hotspotId === 'chest') return null; // handled by the puzzle
  if (itemId === ITEM_KEY) return 'The key is for a lock. The sea chest is the only locked thing here.';
  if (itemId === ITEM_MATCHES && hotspotId === 'lantern' && !state.lanternOiled) {
    return 'A match alone will not light an empty lantern. It needs oil first.';
  }
  if (itemId === ITEM_MATCHES) return 'Matches light things. The lantern, once it has oil.';
  if (itemId === ITEM_OIL && hotspotId === 'lantern') return null; // handled by the puzzle
  if (itemId === ITEM_OIL) return 'Oil belongs in the lantern, not on the floor.';
  return 'That does not work here.';
}

export function hasMatches(state) {
  return hasItem(state, ITEM_MATCHES);
}
