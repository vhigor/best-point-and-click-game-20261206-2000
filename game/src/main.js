// The Lantern Keeper's Last Night: bootstrap and game loop.
// A point and click adventure in one canvas: click the lantern, the sea
// chest or the storm window to explore, talk to Barnaby the cat, and use
// the brass key, the oil can and the matches to light the lighthouse lamp
// before the Albatross reaches the rocks.

import { freshState, resetState } from './state.js';
import { drawFrame } from './render.js';
import { attachInput, arriveAt } from './input.js';
import { INTRO_LINE, say } from './dialogue.js';
import { playSound } from './audio.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let state = freshState();
say(state, 'Mira', INTRO_LINE);

// A screenshot URL (?shot=cover) freezes the clock at the preset's time so
// the render is deterministic; normal play runs the clock live.
const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');
const frozen = shotName !== null && applyShot(state, shotName);

const input = attachInput(canvas, state, {
  onArrive: (spot) => arriveAt(state, spot, playSound),
  onRestart: () => {
    // Reset in place: the handlers above keep closing over this same object.
    resetState(state);
    say(state, 'Mira', INTRO_LINE);
  },
  playSound,
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!frozen) {
    state.time += dt;
    input.update(dt);
  }
  drawFrame(ctx, state, state.time);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
