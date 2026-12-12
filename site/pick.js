// The picking logic. It never touches the page, so it can be unit-tested.

// A random index from 0 to count - 1. `random` returns a number in [0, 1).
export function pickIndex(count, random = Math.random) {
  return Math.floor(random() * count);
}

// A random index from 0 to count - 1, other than `current` (PRD 5.2). It picks
// from the other count - 1 indexes and skips over `current`, so it never loops
// and never returns `current`.
export function pickOther(count, current, random = Math.random) {
  const index = pickIndex(count - 1, random);
  return index >= current ? index + 1 : index;
}
