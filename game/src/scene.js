// The painted scene: the keeper's cottage at dusk, drawn fresh every frame
// on the canvas — stone wall, wooden floor, fireplace, round storm window
// with the sea and the Albatross beyond it, and the lighthouse tower whose
// beam wakes when the lantern is lit.

import { makeRng, range } from './rng.js';

const W = 1280;
const H = 720;
const FLOOR_Y = 440;

// Static decor, seeded once so the room never changes between frames.
const decorRng = makeRng(20261206);
const planks = [];
for (let i = 0; i < 6; i++) {
  planks.push({ y: FLOOR_Y + 12 + i * 18, shade: 0.85 + decorRng() * 0.3, knot: decorRng() * W });
}
const stones = [];
for (let i = 0; i < 46; i++) {
  stones.push({ x: decorRng() * W, y: 40 + decorRng() * 240, w: 60 + decorRng() * 90, h: 26 + decorRng() * 30 });
}
const stars = [];
for (let i = 0; i < 26; i++) {
  stars.push({ x: 545 + decorRng() * 190, y: 110 + decorRng() * 110, r: 0.6 + decorRng() * 1.4, tw: decorRng() * 6 });
}
const raindrops = [];
for (let i = 0; i < 60; i++) {
  raindrops.push({ x: 545 + decorRng() * 190, y: 100 + decorRng() * 190, len: 10 + decorRng() * 14, speed: 260 + decorRng() * 160 });
}

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawWall(ctx) {
  // Warm plaster wall with a stone wainscot.
  const grad = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
  grad.addColorStop(0, '#3a2f28');
  grad.addColorStop(1, '#54402f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, FLOOR_Y);
  // Stone courses, low contrast so the room stays readable.
  ctx.strokeStyle = 'rgba(20, 14, 10, 0.35)';
  ctx.lineWidth = 2;
  for (const s of stones) {
    ctx.strokeRect(s.x, s.y, s.w, s.h);
  }
  // Wooden beams across the ceiling.
  ctx.fillStyle = '#2b1d14';
  ctx.fillRect(0, 0, W, 26);
  ctx.fillStyle = '#3d2a1b';
  for (const bx of [180, 520, 860, 1140]) {
    ctx.fillRect(bx, 0, 26, FLOOR_Y);
  }
}

export function drawFloor(ctx, time) {
  const grad = ctx.createLinearGradient(0, FLOOR_Y, 0, 560);
  grad.addColorStop(0, '#6b4a2c');
  grad.addColorStop(1, '#4a3018');
  ctx.fillStyle = grad;
  ctx.fillRect(0, FLOOR_Y, W, 560 - FLOOR_Y);
  ctx.strokeStyle = 'rgba(30, 18, 8, 0.5)';
  ctx.lineWidth = 2;
  for (const p of planks) {
    ctx.beginPath();
    ctx.moveTo(0, p.y);
    ctx.lineTo(W, p.y);
    ctx.stroke();
    // A knot in each plank.
    ctx.fillStyle = 'rgba(30, 18, 8, 0.35)';
    ctx.beginPath();
    ctx.ellipse(p.knot, p.y + 8, 9, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Woven rug in the middle of the room.
  ctx.fillStyle = '#7a2e2e';
  rr(ctx, 470, 496, 340, 52, 12);
  ctx.fill();
  ctx.strokeStyle = '#d8a24a';
  ctx.lineWidth = 3;
  rr(ctx, 486, 504, 308, 36, 10);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(216, 162, 74, 0.5)';
  ctx.lineWidth = 2;
  rr(ctx, 510, 512, 260, 20, 8);
  ctx.stroke();
}

export function drawFireplace(ctx, time) {
  // Stone fireplace on the left wall, fire breathing softly.
  ctx.fillStyle = '#5d564e';
  ctx.fillRect(60, 200, 170, 240);
  ctx.fillStyle = '#453e37';
  ctx.fillRect(60, 200, 170, 22);
  ctx.fillStyle = '#1c1410';
  rr(ctx, 96, 300, 98, 140, 8);
  ctx.fill();
  // Flames: three flickering tongues.
  const flick = Math.sin(time * 7) * 0.5 + Math.sin(time * 13.7) * 0.5;
  const flames = [
    { x: 145, w: 34, h: 62 + flick * 8, c: '#e8701e' },
    { x: 128, w: 20, h: 40 + flick * 6, c: '#f2a63b' },
    { x: 164, w: 18, h: 34 - flick * 5, c: '#f6d06a' },
  ];
  for (const f of flames) {
    ctx.fillStyle = f.c;
    ctx.beginPath();
    ctx.moveTo(f.x - f.w / 2, 440);
    ctx.quadraticCurveTo(f.x - f.w, 440 - f.h * 0.7, f.x, 440 - f.h);
    ctx.quadraticCurveTo(f.x + f.w, 440 - f.h * 0.7, f.x + f.w / 2, 440);
    ctx.closePath();
    ctx.fill();
  }
  // Warm glow spilling onto the floor.
  const glow = ctx.createRadialGradient(145, 420, 10, 145, 420, 240);
  glow.addColorStop(0, 'rgba(242, 140, 40, 0.22)');
  glow.addColorStop(1, 'rgba(242, 140, 40, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 200, 420, 240);
  // A framed chart of the coast above the mantel.
  ctx.fillStyle = '#8a6b3a';
  ctx.fillRect(84, 222, 122, 62);
  ctx.fillStyle = '#e8d9b0';
  ctx.fillRect(90, 228, 110, 50);
  ctx.strokeStyle = '#4a6b8a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(96, 268);
  ctx.quadraticCurveTo(130, 244, 194, 260);
  ctx.stroke();
  ctx.fillStyle = '#7a2e2e';
  ctx.beginPath();
  ctx.arc(150, 252, 4, 0, Math.PI * 2);
  ctx.fill();
}

export function drawWindow(ctx, state, time) {
  const cx = 640;
  const cy = 190;
  const r = 95;
  // The sea and sky seen through the round window.
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  // Storm sky.
  const sky = ctx.createLinearGradient(0, cy - r, 0, cy + 20);
  sky.addColorStop(0, '#1d2b45');
  sky.addColorStop(1, '#4a5a74');
  ctx.fillStyle = sky;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  // Stars fighting the clouds.
  for (const s of stars) {
    const alpha = 0.25 + 0.55 * Math.abs(Math.sin(time * 0.8 + s.tw));
    ctx.fillStyle = `rgba(255, 244, 200, ${alpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  // The sea: layered rolling waves.
  ctx.fillStyle = '#22405c';
  ctx.fillRect(cx - r, cy + 30, r * 2, r);
  for (let layer = 0; layer < 3; layer++) {
    ctx.fillStyle = ['#2c5378', '#35648f', '#41749f'][layer];
    ctx.beginPath();
    ctx.moveTo(cx - r, cy + 44 + layer * 26);
    for (let x = -r; x <= r; x += 8) {
      const wave = Math.sin((x + cx) * 0.045 + time * (1.1 + layer * 0.35) + layer * 2) * 7;
      ctx.lineTo(cx + x, cy + 44 + layer * 26 + wave);
    }
    ctx.lineTo(cx + r, cy + r);
    ctx.lineTo(cx - r, cy + r);
    ctx.closePath();
    ctx.fill();
  }
  // The Albatross, a small ship heeling in the waves.
  const shipX = cx + Math.sin(time * 0.5) * 14 - 30;
  const shipY = cy + 78 + Math.sin(time * 1.3) * 4;
  const heel = Math.sin(time * 1.3) * 0.1;
  ctx.save();
  ctx.translate(shipX, shipY);
  ctx.rotate(heel);
  ctx.fillStyle = '#14100c';
  ctx.beginPath();
  ctx.moveTo(-34, 0);
  ctx.lineTo(34, 0);
  ctx.lineTo(24, 12);
  ctx.lineTo(-22, 12);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#14100c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -34);
  ctx.stroke();
  ctx.fillStyle = 'rgba(232, 217, 176, 0.9)';
  ctx.beginPath();
  ctx.moveTo(2, -32);
  ctx.lineTo(22, -16);
  ctx.lineTo(2, -12);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // The lighthouse tower on the far headland, dark until the lamp is lit.
  ctx.fillStyle = '#101018';
  ctx.beginPath();
  ctx.moveTo(cx + 44, cy + 62);
  ctx.lineTo(cx + 52, cy - 18);
  ctx.lineTo(cx + 70, cy - 18);
  ctx.lineTo(cx + 78, cy + 62);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#101018';
  ctx.fillRect(cx + 48, cy - 30, 26, 12);
  if (state.lanternLit) {
    // The lamp room glows and the beam sweeps the sea.
    const beamAngle = -0.5 + 0.45 * Math.sin(time * 0.7);
    ctx.save();
    ctx.translate(cx + 61, cy - 24);
    ctx.rotate(beamAngle);
    const beam = ctx.createLinearGradient(0, 0, -260, 0);
    beam.addColorStop(0, 'rgba(255, 230, 140, 0.55)');
    beam.addColorStop(1, 'rgba(255, 230, 140, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(-260, -42);
    ctx.lineTo(-260, 42);
    ctx.lineTo(0, 6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#ffe68c';
    ctx.beginPath();
    ctx.arc(cx + 61, cy - 24, 7, 0, Math.PI * 2);
    ctx.fill();
    const lampGlow = ctx.createRadialGradient(cx + 61, cy - 24, 2, cx + 61, cy - 24, 46);
    lampGlow.addColorStop(0, 'rgba(255, 230, 140, 0.5)');
    lampGlow.addColorStop(1, 'rgba(255, 230, 140, 0)');
    ctx.fillStyle = lampGlow;
    ctx.beginPath();
    ctx.arc(cx + 61, cy - 24, 46, 0, Math.PI * 2);
    ctx.fill();
  }
  // Rain streaking the glass.
  ctx.strokeStyle = 'rgba(200, 220, 240, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (const d of raindrops) {
    const y = ((d.y + time * d.speed) % 260) + cy - r;
    ctx.moveTo(d.x, y);
    ctx.lineTo(d.x - 3, y + d.len);
  }
  ctx.stroke();
  ctx.restore();
  // Window frame and crossbars.
  ctx.strokeStyle = '#2b1d14';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#3d2a1b';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();
  ctx.fillStyle = '#c8a24a';
  ctx.beginPath();
  ctx.arc(cx, cy, 6, 0, Math.PI * 2);
  ctx.fill();
}

export function drawTableAndLantern(ctx, state, time) {
  // The oak table on the right, holding the brass lantern.
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(920, 320, 260, 16);
  ctx.fillStyle = '#3a2412';
  ctx.fillRect(936, 336, 18, 104);
  ctx.fillRect(1146, 336, 18, 104);
  // A chart and a compass rose on the table.
  ctx.fillStyle = '#e8d9b0';
  ctx.save();
  ctx.translate(1120, 328);
  ctx.rotate(0.06);
  ctx.fillRect(-34, -8, 68, 16);
  ctx.restore();
  ctx.strokeStyle = '#7a2e2e';
  ctx.beginPath();
  ctx.arc(960, 328, 12, 0, Math.PI * 2);
  ctx.stroke();
  // The brass lantern itself.
  const lx = 1010;
  const ly = 250;
  const lit = state.lanternLit;
  if (lit) {
    const glow = ctx.createRadialGradient(lx, ly, 6, lx, ly, 150);
    glow.addColorStop(0, 'rgba(255, 210, 110, 0.5)');
    glow.addColorStop(1, 'rgba(255, 210, 110, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lx, ly, 150, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#8a6b1e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(lx, ly - 52, 14, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = '#b08a2e';
  ctx.fillRect(lx - 26, ly - 44, 52, 10);
  ctx.fillStyle = lit ? '#ffe9a0' : '#c8b98a';
  ctx.beginPath();
  ctx.moveTo(lx - 22, ly - 34);
  ctx.lineTo(lx + 22, ly - 34);
  ctx.lineTo(lx + 16, ly + 22);
  ctx.lineTo(lx - 16, ly + 22);
  ctx.closePath();
  ctx.fill();
  if (lit) {
    const flick = Math.sin(time * 9) * 3;
    ctx.fillStyle = '#ff9d2e';
    ctx.beginPath();
    ctx.moveTo(lx - 7, ly + 18);
    ctx.quadraticCurveTo(lx - 10, ly - 8, lx, ly - 16 - flick);
    ctx.quadraticCurveTo(lx + 10, ly - 8, lx + 7, ly + 18);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = '#6b4d12';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(lx - 22, ly - 34);
  ctx.lineTo(lx - 16, ly + 22);
  ctx.moveTo(lx + 22, ly - 34);
  ctx.lineTo(lx + 16, ly + 22);
  ctx.stroke();
  ctx.fillStyle = '#b08a2e';
  ctx.fillRect(lx - 28, ly + 22, 56, 10);
  ctx.fillStyle = '#8a6b1e';
  ctx.fillRect(lx - 30, ly + 32, 60, 6);
  // A hanging oil lamp above the table, swaying gently.
  const sway = Math.sin(time * 0.9) * 4;
  ctx.strokeStyle = '#2b1d14';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(1060 + sway, 26);
  ctx.lineTo(1060 + sway, 150);
  ctx.stroke();
  ctx.fillStyle = '#b08a2e';
  ctx.beginPath();
  ctx.moveTo(1044 + sway, 150);
  ctx.lineTo(1076 + sway, 150);
  ctx.lineTo(1070 + sway, 176);
  ctx.lineTo(1050 + sway, 176);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 220, 130, 0.85)';
  ctx.beginPath();
  ctx.arc(1060 + sway, 164, 6, 0, Math.PI * 2);
  ctx.fill();
}

export function drawChest(ctx, state) {
  // The old sea chest, banded in iron, its lid open once unlocked.
  const x = 300;
  const y = 470;
  const open = state.chestOpen;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(x, y + 58, 118, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  if (open) {
    // Lid swung up, standing behind the chest so the inside shows.
    ctx.fillStyle = '#5a3a1a';
    rr(ctx, x - 98, y - 104, 196, 100, 14);
    ctx.fill();
    ctx.fillStyle = '#2e2e33';
    ctx.fillRect(x - 78, y - 104, 10, 100);
    ctx.fillRect(x + 68, y - 104, 10, 100);
    ctx.fillStyle = '#7a4a22';
    rr(ctx, x - 84, y - 92, 168, 76, 8);
    ctx.fill();
    // Inside: folded charts and the glint of the oil can's brass.
    ctx.fillStyle = '#1c1410';
    ctx.fillRect(x - 100, y - 10, 200, 16);
    ctx.fillStyle = '#e8d9b0';
    ctx.save();
    ctx.translate(x - 40, y - 4);
    ctx.rotate(-0.12);
    ctx.fillRect(-34, -8, 68, 16);
    ctx.restore();
  } else {
    // Closed lid, domed.
    ctx.fillStyle = '#6b4423';
    ctx.beginPath();
    ctx.moveTo(x - 105, y);
    ctx.lineTo(x - 105, y - 28);
    ctx.quadraticCurveTo(x, y - 78, x + 105, y - 28);
    ctx.lineTo(x + 105, y);
    ctx.closePath();
    ctx.fill();
  }
  // Body and iron bands.
  ctx.fillStyle = '#5a3a1a';
  ctx.fillRect(x - 105, y - 6, 210, 56);
  ctx.fillStyle = '#2e2e33';
  ctx.fillRect(x - 78, y - 6, 12, 56);
  ctx.fillRect(x + 66, y - 6, 12, 56);
  ctx.fillRect(x - 105, y - 6, 210, 8);
  // Lock plate: brass when locked, open when the key has turned.
  if (open) {
    ctx.fillStyle = '#b08a2e';
    ctx.fillRect(x - 14, y + 2, 28, 18);
  } else {
    ctx.fillStyle = '#c8a24a';
    ctx.beginPath();
    ctx.arc(x, y + 8, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2e2e33';
    ctx.beginPath();
    ctx.arc(x, y + 8, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x - 2, y + 8, 4, 10);
  }
}

export function drawWallDecor(ctx, time) {
  // Rope coil and a ship's wheel on the back wall, left of the window.
  ctx.strokeStyle = '#a8874f';
  ctx.lineWidth = 7;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(420, 180, 26 + i * 9, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = '#6b4423';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(880, 170, 34, 0, Math.PI * 2);
  ctx.stroke();
  for (let a = 0; a < 8; a++) {
    const ang = (a / 8) * Math.PI * 2 + 0.2;
    ctx.beginPath();
    ctx.moveTo(880 + Math.cos(ang) * 34, 170 + Math.sin(ang) * 34);
    ctx.lineTo(880 + Math.cos(ang) * 48, 170 + Math.sin(ang) * 48);
    ctx.stroke();
  }
  // A small portrait of the old keeper, Mira's father, on the left wall.
  ctx.fillStyle = '#8a6b3a';
  ctx.fillRect(290, 130, 76, 96);
  ctx.fillStyle = '#3a4a5a';
  ctx.fillRect(298, 138, 60, 80);
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath();
  ctx.arc(328, 162, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d8d8d8';
  ctx.beginPath();
  ctx.arc(328, 160, 15, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#2e3a4a';
  ctx.beginPath();
  ctx.moveTo(302, 218);
  ctx.quadraticCurveTo(328, 182, 354, 218);
  ctx.closePath();
  ctx.fill();
}
