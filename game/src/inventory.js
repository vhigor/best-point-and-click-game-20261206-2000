// The inventory strip: the two objects Mira carries (and anything she
// finds), drawn as little painted icons in slots along the bottom bar.
// Clicking a slot picks the item up; clicking again puts it back.

export const STRIP = {
  x: 0,
  y: 636,
  w: 1280,
  h: 84,
  slotSize: 46,
  slotGap: 12,
  startX: 24,
};

// Slot rectangles, laid out left to right.
export function slotRect(index) {
  return {
    x: STRIP.startX + index * (STRIP.slotSize + STRIP.slotGap),
    y: STRIP.y + 10,
    w: STRIP.slotSize,
    h: STRIP.slotSize,
  };
}

// Which inventory slot (index) sits under a canvas point, or -1.
export function slotAt(state, px, py) {
  for (let i = 0; i < state.inventory.length; i++) {
    const r = slotRect(i);
    if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return i;
  }
  return -1;
}

function drawKeyIcon(ctx, cx, cy) {
  ctx.strokeStyle = '#e8c95a';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx - 8, cy, 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx + 1, cy);
  ctx.lineTo(cx + 18, cy);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx + 12, cy);
  ctx.lineTo(cx + 12, cy + 7);
  ctx.moveTo(cx + 18, cy);
  ctx.lineTo(cx + 18, cy + 7);
  ctx.stroke();
}

function drawMatchesIcon(ctx, cx, cy) {
  // A little matchbox with two matches leaning out.
  ctx.fillStyle = '#b02e2e';
  ctx.fillRect(cx - 16, cy - 6, 32, 20);
  ctx.fillStyle = '#e8d9b0';
  ctx.fillRect(cx - 16, cy - 6, 32, 6);
  ctx.strokeStyle = '#e8b98a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx - 6, cy - 6);
  ctx.lineTo(cx - 10, cy - 20);
  ctx.moveTo(cx + 4, cy - 6);
  ctx.lineTo(cx + 8, cy - 20);
  ctx.stroke();
  ctx.fillStyle = '#e8701e';
  ctx.beginPath();
  ctx.arc(cx - 10, cy - 21, 3.5, 0, Math.PI * 2);
  ctx.arc(cx + 8, cy - 21, 3.5, 0, Math.PI * 2);
  ctx.fill();
}

function drawOilIcon(ctx, cx, cy) {
  // A brass oil can with a spout.
  ctx.fillStyle = '#b08a2e';
  ctx.beginPath();
  ctx.moveTo(cx - 12, cy - 8);
  ctx.lineTo(cx + 12, cy - 8);
  ctx.lineTo(cx + 10, cy + 12);
  ctx.lineTo(cx - 10, cy + 12);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6b1e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx + 10, cy - 4);
  ctx.lineTo(cx + 20, cy - 14);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy - 12, 5, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = '#8a6b1e';
  ctx.fillRect(cx - 14, cy + 12, 28, 4);
}

export function drawItemIcon(ctx, id, cx, cy) {
  if (id === 'key') drawKeyIcon(ctx, cx, cy);
  else if (id === 'matches') drawMatchesIcon(ctx, cx, cy);
  else if (id === 'oil') drawOilIcon(ctx, cx, cy);
}

export function drawInventory(ctx, state) {
  // The strip itself: a dark wooden bar across the bottom.
  ctx.fillStyle = 'rgba(16, 12, 8, 0.92)';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, STRIP.h);
  ctx.fillStyle = '#c8a24a';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, 3);

  state.inventory.forEach((item, i) => {
    const r = slotRect(i);
    const selected = state.selectedItem === item.id;
    const hovered = state.hoverItem === i;
    ctx.fillStyle = selected ? '#4a3a1a' : hovered ? '#33291a' : '#241c12';
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = selected ? '#ffd76a' : '#8a6b3a';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.strokeRect(r.x, r.y, r.w, r.h);
    drawItemIcon(ctx, item.id, r.x + r.w / 2, r.y + r.h / 2);
    // Name under the slot, so the strip reads at a glance.
    ctx.fillStyle = selected ? '#ffd76a' : '#d8c9a0';
    ctx.font = '12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.name, r.x + r.w / 2, r.y + r.h + 13);
  });

  // The selected item's hint, on the right side of the strip.
  const selected = state.inventory.find((item) => item.id === state.selectedItem);
  ctx.textAlign = 'right';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillStyle = '#d8c9a0';
  if (selected) {
    ctx.fillText(`${selected.name} — ${selected.hint}. Click a hotspot to use it, or press Esc.`, 1256, STRIP.y + 42);
  } else {
    ctx.fillText('Click an object to pick it up, then click where to use it.', 1256, STRIP.y + 42);
  }
  ctx.textAlign = 'left';
}
