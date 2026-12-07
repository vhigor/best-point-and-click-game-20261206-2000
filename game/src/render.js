// The frame: paints the room, the characters, the hotspot glows and
// labels, the dialogue box, the inventory strip and the win banner, in
// that order, every animation frame.

import {
  drawChest,
  drawFireplace,
  drawFloor,
  drawTableAndLantern,
  drawWall,
  drawWallDecor,
  drawWindow,
} from './scene.js';
import { drawCat, drawMira } from './characters.js';
import { drawInventory } from './inventory.js';
import { CAT_SPOT, HOTSPOTS } from './hotspots.js';
import { currentLine } from './dialogue.js';
import { winBanner } from './puzzle.js';

const W = 1280;
const H = 720;

function drawHotspotGlow(ctx, state, time) {
  // Each hotspot breathes a soft golden ring so it reads as usable.
  const pulse = 0.45 + 0.25 * Math.sin(time * 2.2);
  for (const spot of [...HOTSPOTS, CAT_SPOT]) {
    const hovered = state.hover && state.hover.id === spot.id;
    ctx.save();
    ctx.strokeStyle = hovered ? `rgba(255, 215, 106, 0.95)` : `rgba(255, 215, 106, ${pulse.toFixed(2)})`;
    ctx.lineWidth = hovered ? 3 : 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.ellipse(spot.x, spot.y, spot.rx + (hovered ? 6 : 2), spot.ry + (hovered ? 6 : 2), 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    // A small sparkle marker above each hotspot.
    const sparkle = 0.5 + 0.5 * Math.sin(time * 3 + spot.x);
    ctx.fillStyle = `rgba(255, 230, 140, ${(0.35 + sparkle * 0.45).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(spot.x, spot.y - spot.ry - 12, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawHoverLabel(ctx, state) {
  if (!state.hover) return;
  const spot = state.hover;
  const selected = state.inventory.find((item) => item.id === state.selectedItem);
  const text = selected
    ? `Use ${selected.name} on ${spot.label}`
    : `${spot.verb} ${spot.label}`;
  ctx.font = 'bold 15px Georgia, serif';
  const width = ctx.measureText(text).width + 24;
  const x = Math.min(Math.max(spot.x - width / 2, 8), W - width - 8);
  const y = spot.y - spot.ry - 44;
  ctx.fillStyle = 'rgba(16, 12, 8, 0.9)';
  ctx.beginPath();
  ctx.roundRect(x, y, width, 28, 6);
  ctx.fill();
  ctx.strokeStyle = '#c8a24a';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#ffd76a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + width / 2, y + 15);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

function drawDialogueBox(ctx, state) {
  // A slim bar between the room and the inventory strip.
  const boxX = 16;
  const boxY = 566;
  const boxW = 1248;
  const boxH = 64;
  ctx.fillStyle = 'rgba(12, 9, 6, 0.88)';
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, 10);
  ctx.fill();
  ctx.strokeStyle = '#c8a24a';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Speaker name tab.
  ctx.fillStyle = '#b02e2e';
  ctx.beginPath();
  ctx.roundRect(boxX + 16, boxY - 12, 110, 26, 6);
  ctx.fill();
  ctx.fillStyle = '#fff2d8';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(state.speaker.toUpperCase(), boxX + 71, boxY + 6);
  ctx.textAlign = 'left';
  // The typed line, wrapped to the box (two lines at most).
  ctx.fillStyle = '#f2e8cc';
  ctx.font = '17px Georgia, serif';
  const line = currentLine(state);
  const words = line.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const trial = current ? `${current} ${word}` : word;
    if (ctx.measureText(trial).width > boxW - 180 && current) {
      lines.push(current);
      current = word;
    } else {
      current = trial;
    }
  }
  if (current) lines.push(current);
  lines.slice(0, 2).forEach((text, i) => {
    ctx.fillText(text, boxX + 150, boxY + 28 + i * 22);
  });
  // "Click to finish" hint while a line is still typing.
  if (!state.lineFull) {
    ctx.fillStyle = '#c8a24a';
    ctx.font = 'italic 12px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('click to finish…', boxX + boxW - 16, boxY + boxH - 10);
    ctx.textAlign = 'left';
  }
}

function drawTitle(ctx, state) {
  // The game's title, small, in the top corner — and the goal reminder.
  ctx.fillStyle = 'rgba(12, 9, 6, 0.6)';
  ctx.beginPath();
  ctx.roundRect(16, 12, 430, 44, 8);
  ctx.fill();
  ctx.fillStyle = '#e8d9b0';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText('The Lantern Keeper\u2019s Last Night', 28, 31);
  ctx.fillStyle = '#c8a24a';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.fillText(state.won ? 'The light is lit — the ship is safe.' : 'Light the lighthouse lamp before the storm takes the ship.', 28, 49);
}

function drawWinBanner(ctx, state) {
  const banner = winBanner(state);
  if (!banner) return;
  const fade = Math.min(1, (state.time - state.winTime) / 1.5);
  ctx.save();
  ctx.globalAlpha = fade;
  ctx.fillStyle = 'rgba(12, 9, 6, 0.82)';
  ctx.beginPath();
  ctx.roundRect(340, 296, 600, 120, 12);
  ctx.fill();
  ctx.strokeStyle = '#ffd76a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffd76a';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(banner.title, 640, 344);
  ctx.fillStyle = '#f2e8cc';
  ctx.font = 'italic 17px Georgia, serif';
  ctx.fillText(banner.sub, 640, 376);
  ctx.fillStyle = '#c8a24a';
  ctx.font = '13px Georgia, serif';
  ctx.fillText('Press R to play again', 640, 400);
  ctx.restore();
  ctx.textAlign = 'left';
}

function drawCursorHint(ctx, state) {
  // When an item is selected, its name follows the cursor.
  if (!state.selectedItem) return;
  const item = state.inventory.find((entry) => entry.id === state.selectedItem);
  if (!item) return;
  ctx.font = 'bold 13px Georgia, serif';
  const width = ctx.measureText(item.name).width + 20;
  ctx.fillStyle = 'rgba(16, 12, 8, 0.9)';
  ctx.beginPath();
  ctx.roundRect(state.mouseX + 14, state.mouseY + 10, width, 24, 5);
  ctx.fill();
  ctx.fillStyle = '#ffd76a';
  ctx.fillText(item.name, state.mouseX + 24, state.mouseY + 27);
}

export function drawFrame(ctx, state, time) {
  ctx.clearRect(0, 0, W, H);
  drawWall(ctx);
  drawWallDecor(ctx, time);
  drawWindow(ctx, state, time);
  drawFireplace(ctx, time);
  drawFloor(ctx, time);
  drawChest(ctx, state);
  drawTableAndLantern(ctx, state, time);
  drawCat(ctx, state, time);
  drawMira(ctx, state, time);
  drawHotspotGlow(ctx, state, time);
  drawHoverLabel(ctx, state);
  drawTitle(ctx, state);
  drawDialogueBox(ctx, state);
  drawInventory(ctx, state);
  drawWinBanner(ctx, state);
  drawCursorHint(ctx, state);
}
