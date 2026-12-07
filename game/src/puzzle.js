// The puzzle: three steps in story order — unlock the chest, oil the
// lantern, light the flame — and the win that follows.

import { addItem, ITEM_MATCHES, ITEM_OIL, removeItem } from './state.js';
import { say } from './dialogue.js';

// Try to use an inventory item on a hotspot. Returns true when the pair
// did something (so the caller can clear the selection).
export function useItemOn(state, itemId, hotspotId) {
  if (itemId === 'key' && hotspotId === 'chest') {
    if (state.chestOpen) {
      say(state, 'Mira', 'The chest is already open.');
      return true;
    }
    state.chestOpen = true;
    removeItem(state, 'key');
    addItem(state, {
      id: ITEM_OIL,
      name: 'Oil Can',
      hint: 'for the lantern',
    });
    say(
      state,
      'Mira',
      'Click! Inside the chest: Father\u2019s oil can — and a note: \u201COil first, then flame. The lamp drinks before it shines.\u201D',
    );
    return true;
  }

  if (itemId === ITEM_OIL && hotspotId === 'lantern') {
    if (state.lanternLit) {
      say(state, 'Mira', 'The lantern already burns.');
      return true;
    }
    if (state.lanternOiled) {
      say(state, 'Mira', 'The lantern is already full of oil.');
      return true;
    }
    state.lanternOiled = true;
    removeItem(state, ITEM_OIL);
    say(state, 'Mira', 'Glug, glug. The lantern is full of oil now. One match will wake it.');
    return true;
  }

  if (itemId === ITEM_MATCHES && hotspotId === 'lantern') {
    if (state.lanternLit) {
      say(state, 'Mira', 'The lantern already burns.');
      return true;
    }
    if (!state.lanternOiled) {
      say(state, 'Mira', 'The wick catches for a heartbeat, then dies. An empty lantern cannot burn — it needs oil first.');
      return true;
    }
    state.lanternLit = true;
    state.won = true;
    state.winTime = state.time;
    say(
      state,
      'Mira',
      'The flame catches! The beam sweeps out over the storm — and the Albatross turns for the harbour. You did it!',
    );
    return true;
  }

  return false;
}

// The win banner the scene paints once the lamp is lit.
export function winBanner(state) {
  if (!state.won) return null;
  const seconds = Math.floor(state.time - state.winTime);
  return {
    title: 'THE LIGHT IS LIT',
    sub: 'The Albatross is safe. Mira kept the light.',
    seconds,
  };
}

export function isWon(state) {
  return state.won;
}
