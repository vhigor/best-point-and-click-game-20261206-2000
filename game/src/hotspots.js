// Hotspots: the three usable places in the cottage, plus Barnaby the cat.
// Each one knows where it sits on the canvas, where Mira walks to use it,
// and what label the cursor shows.

export const HOTSPOTS = [
  {
    id: 'lantern',
    label: 'Brass Lantern',
    // The lantern on the table, right side of the room.
    x: 1010, y: 250, rx: 62, ry: 78,
    walkX: 930,
    verb: 'Look at',
  },
  {
    id: 'chest',
    label: 'Old Sea Chest',
    // The chest by the fireplace, left side.
    x: 300, y: 470, rx: 105, ry: 62,
    walkX: 380,
    verb: 'Look at',
  },
  {
    id: 'window',
    label: 'Storm Window',
    // The round window in the middle of the back wall.
    x: 640, y: 190, rx: 95, ry: 95,
    walkX: 640,
    verb: 'Look through',
  },
];

export const CAT_SPOT = {
  id: 'cat',
  label: 'Barnaby the Cat',
  x: 470, y: 505, rx: 52, ry: 34,
  walkX: 520,
  verb: 'Talk to',
};

// Ellipse hit test: is the point inside this spot?
export function insideSpot(spot, px, py) {
  const dx = (px - spot.x) / spot.rx;
  const dy = (py - spot.y) / spot.ry;
  return dx * dx + dy * dy <= 1;
}

// The hotspot (or the cat) under a canvas point, or null.
export function spotAt(px, py) {
  for (const spot of HOTSPOTS) {
    if (insideSpot(spot, px, py)) return spot;
  }
  if (insideSpot(CAT_SPOT, px, py)) return CAT_SPOT;
  return null;
}

// The label the cursor shows for a spot, given the selected inventory item.
export function cursorLabel(spot, selectedItemName) {
  if (!spot) return selectedItemName ? `Use ${selectedItemName} on…` : '';
  if (selectedItemName) return `Use ${selectedItemName} on ${spot.label}`;
  return `${spot.verb} ${spot.label}`;
}
