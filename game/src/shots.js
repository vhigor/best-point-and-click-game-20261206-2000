// Screenshot presets: `?shot=cover|chest|lantern|dawn` puts the game in a
// fixed, fully-typed state at a fixed clock, so every screenshot is a real
// render of the game's own code and reproducible from the same URL.

import { addItem, ITEM_OIL, removeItem } from './state.js';
import { INTRO_LINE, say } from './dialogue.js';

function showFull(state) {
  state.lineShown = state.line.length;
  state.lineFull = true;
}

// The four states, each chosen so the shot shows the game at its best.
export const SHOTS = {
  // The cover: the whole room, Mira mid-floor, the intro line, key + matches.
  cover: (state) => {
    state.miraX = 640;
    state.miraTargetX = 640;
    state.miraFacing = -1;
    say(state, 'Mira', INTRO_LINE);
    showFull(state);
    state.time = 4.2;
  },
  // The chest stands open and the oil can has joined the inventory.
  chest: (state) => {
    state.miraX = 360;
    state.miraTargetX = 360;
    state.miraFacing = 1;
    state.chestOpen = true;
    removeItem(state, 'key');
    addItem(state, { id: ITEM_OIL, name: 'Oil Can', hint: 'for the lantern' });
    say(
      state,
      'Mira',
      'Click! Inside the chest: Father\u2019s oil can — and a note: \u201COil first, then flame. The lamp drinks before it shines.\u201D',
    );
    showFull(state);
    state.time = 6.8;
  },
  // The lantern is full of oil, Mira beside the table, matches in hand.
  lantern: (state) => {
    state.miraX = 920;
    state.miraTargetX = 920;
    state.miraFacing = 1;
    state.chestOpen = true;
    state.lanternOiled = true;
    removeItem(state, 'key');
    removeItem(state, 'oil');
    state.selectedItem = 'matches';
    say(state, 'Mira', 'The lantern is full of oil. One match and it will burn.');
    showFull(state);
    state.time = 2.5;
  },
  // The lamp is lit: the beam sweeps the storm and the ship turns home.
  dawn: (state) => {
    state.miraX = 760;
    state.miraTargetX = 760;
    state.miraFacing = 1;
    state.chestOpen = true;
    state.lanternOiled = true;
    state.lanternLit = true;
    state.won = true;
    state.winTime = 0;
    removeItem(state, 'key');
    removeItem(state, 'oil');
    say(
      state,
      'Mira',
      'The flame catches! The beam sweeps out over the storm — and the Albatross turns for the harbour. You did it!',
    );
    showFull(state);
    state.time = 3.1;
  },
};

export function applyShot(state, name) {
  const preset = SHOTS[name];
  if (!preset) return false;
  preset(state);
  return true;
}
