// Input: mouse and keyboard. A click walks Mira to a hotspot and then
// acts on it; a click on an inventory slot picks an item up; a selected
// item plus a hotspot click uses the item there. The cursor always says
// what a click would do.

import { spotAt } from './hotspots.js';
import { slotAt } from './inventory.js';
import { advanceDialogue, catLine, examineLine, finishDialogue, hintFor, say } from './dialogue.js';
import { useItemOn } from './puzzle.js';

export function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * canvas.width,
    y: ((event.clientY - rect.top) / rect.height) * canvas.height,
  };
}

// Mira walks toward her target at a steady pace; returns true while moving.
export function stepWalk(state, dt) {
  const dx = state.miraTargetX - state.miraX;
  if (Math.abs(dx) < 4) {
    state.miraX = state.miraTargetX;
    state.miraWalking = false;
    return false;
  }
  state.miraFacing = dx > 0 ? 1 : -1;
  state.miraWalking = true;
  state.miraX += Math.sign(dx) * 190 * dt;
  return true;
}

export function attachInput(canvas, state, hooks) {
  // hooks: { onArrive(spot), onRestart(), playSound(name) }
  let pendingSpot = null;

  function updateHover(point) {
    state.mouseX = point.x;
    state.mouseY = point.y;
    state.hoverItem = slotAt(state, point.x, point.y);
    state.hover = state.hoverItem >= 0 ? null : spotAt(point.x, point.y);
    const spot = state.hover;
    const selected = state.inventory.find((item) => item.id === state.selectedItem);
    canvas.style.cursor = spot || state.hoverItem >= 0 ? 'pointer' : selected ? 'crosshair' : 'default';
  }

  function arrive() {
    if (!pendingSpot) return;
    const spot = pendingSpot;
    pendingSpot = null;
    hooks.onArrive(spot);
  }

  canvas.addEventListener('pointermove', (event) => {
    updateHover(canvasPoint(canvas, event));
  });

  canvas.addEventListener('pointerdown', (event) => {
    const point = canvasPoint(canvas, event);
    // A click while a line is still typing just finishes the line.
    if (!state.lineFull) {
      finishDialogue(state);
      return;
    }
    // Inventory slots first: pick up or put back an item.
    const slot = slotAt(state, point.x, point.y);
    if (slot >= 0) {
      const item = state.inventory[slot];
      state.selectedItem = state.selectedItem === item.id ? null : item.id;
      hooks.playSound('pick');
      return;
    }
    const spot = spotAt(point.x, point.y);
    if (!spot) {
      // Clicking empty floor: Mira strolls there, nothing else happens.
      state.miraTargetX = Math.max(60, Math.min(1220, point.x));
      pendingSpot = null;
      return;
    }
    // Walk to the spot, then act on it.
    state.miraTargetX = spot.walkX;
    pendingSpot = spot;
    hooks.playSound('step');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      state.selectedItem = null;
    } else if (event.key === 'r' || event.key === 'R') {
      hooks.onRestart();
    } else if (event.key >= '1' && event.key <= '9') {
      const index = Number(event.key) - 1;
      const item = state.inventory[index];
      if (item) {
        state.selectedItem = state.selectedItem === item.id ? null : item.id;
        hooks.playSound('pick');
      }
    }
  });

  // Called every frame: when Mira reaches her target, act on the hotspot.
  return {
    update(dt) {
      const arrived = stepWalk(state, dt);
      if (!arrived && pendingSpot) arrive();
      advanceDialogue(state, dt);
    },
    arriveNow() {
      arrive();
    },
  };
}

// What happens when Mira arrives at a hotspot (or the cat).
export function arriveAt(state, spot, playSound) {
  const selectedId = state.selectedItem;
  if (selectedId) {
    const done = useItemOn(state, selectedId, spot.id);
    state.selectedItem = null;
    if (done) {
      playSound(state.won ? 'win' : 'use');
      return;
    }
    say(state, 'Mira', hintFor(state, selectedId, spot.id));
    playSound('nope');
    return;
  }
  if (spot.id === 'cat') {
    say(state, 'Barnaby', catLine(state));
    playSound('meow');
    return;
  }
  say(state, 'Mira', examineLine(state, spot.id));
  playSound('talk');
}
