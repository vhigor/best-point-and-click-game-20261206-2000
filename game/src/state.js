// The whole game state in one place: where Mira stands, what the player
// has done, what the inventory holds, and which line is being spoken.

export const ITEM_KEY = 'key';
export const ITEM_MATCHES = 'matches';
export const ITEM_OIL = 'oil';

export function freshState() {
  return {
    // Mira's walk target and position (canvas x, floor y is fixed).
    miraX: 640,
    miraTargetX: 640,
    miraFacing: 1, // 1 = right, -1 = left
    miraWalking: false,

    // Puzzle flags, in story order.
    chestOpen: false,
    lanternOiled: false,
    lanternLit: false,
    noteRead: false,
    won: false,
    winTime: 0,

    // What the cat remembers: every time the player talks to Barnaby.
    catChats: 0,

    // Inventory: the two starting objects, plus the oil can found in the chest.
    inventory: [
      { id: ITEM_KEY, name: 'Brass Key', hint: 'fits the old sea chest' },
      { id: ITEM_MATCHES, name: 'Matches', hint: 'a flame for the lantern' },
    ],
    selectedItem: null, // id of the inventory item held by the cursor, or null

    // Dialogue: who speaks, the line, and how much of it is typed out.
    speaker: 'Mira',
    line: '',
    lineShown: 0,
    lineFull: false,

    // Hover feedback.
    hover: null, // hotspot id under the cursor, or 'cat', or null
    hoverItem: null, // inventory slot index under the cursor, or null

    // Clock for rain, waves, the beam sweep and idle animation.
    time: 0,
    startedAt: 0,
  };
}

export function addItem(state, item) {
  if (!state.inventory.some((entry) => entry.id === item.id)) {
    state.inventory.push(item);
  }
}

// Restart in place: refill the same state object with a fresh game, so the
// input handlers that already close over it keep working.
export function resetState(state) {
  const next = freshState();
  for (const key of Object.keys(state)) delete state[key];
  Object.assign(state, next);
}

export function hasItem(state, id) {
  return state.inventory.some((entry) => entry.id === id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((entry) => entry.id !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}
