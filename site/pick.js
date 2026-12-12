// The picking logic. It never touches the page, so it can be unit-tested.

// A random index from 0 to count - 1. `random` returns a number in [0, 1).
export function pickIndex(count, random = Math.random) {
  return Math.floor(random() * count);
}
