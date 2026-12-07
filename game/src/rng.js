// Seeded random numbers for the painted scene: the same seed always paints
// the same rain, stars and waves, so screenshots are reproducible.

export function makeRng(seed) {
  let state = (seed >>> 0) || 1;
  return function next() {
    // Mulberry32: small, fast, deterministic.
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pick(rng, list) {
  return list[Math.floor(rng() * list.length)];
}

export function range(rng, min, max) {
  return min + rng() * (max - min);
}
