// PRD 5.1 Quote on load: every quote can come up (TDD test plan, row 5.1).
import { describe, expect, it } from 'vitest';
import { pickIndex, pickOther } from '../../site/pick.js';

describe('pickIndex', () => {
  it('over 2,000 draws reaches all 20 indexes, and only those', () => {
    const seen = new Set();
    for (let i = 0; i < 2000; i += 1) {
      const index = pickIndex(20);
      expect(Number.isInteger(index)).toBe(true);
      expect(index).toBeGreaterThanOrEqual(0);
      expect(index).toBeLessThan(20);
      seen.add(index);
    }
    expect(seen.size).toBe(20);
  });

  it('with a fixed random, returns the expected index', () => {
    expect(pickIndex(20, () => 0)).toBe(0);
    expect(pickIndex(20, () => 0.5)).toBe(10);
    expect(pickIndex(20, () => 0.07)).toBe(1);
    expect(pickIndex(20, () => 0.9999999)).toBe(19);
  });
});

// PRD 5.2 Another quote: never the same twice running, reaches all 20 (TDD test plan, row 5.2).
describe('pickOther', () => {
  it('over a chain of 2,000 calls never returns current and reaches all 20 indexes', () => {
    const seen = new Set();
    let current = pickIndex(20);
    seen.add(current);
    for (let i = 0; i < 2000; i += 1) {
      const next = pickOther(20, current);
      expect(Number.isInteger(next)).toBe(true);
      expect(next).toBeGreaterThanOrEqual(0);
      expect(next).toBeLessThan(20);
      expect(next).not.toBe(current);
      seen.add(next);
      current = next;
    }
    expect(seen.size).toBe(20);
  });

  it('with random at 0 and at just under 1, stays in range and never returns current', () => {
    for (let current = 0; current < 20; current += 1) {
      for (const value of [0, 0.9999999]) {
        const next = pickOther(20, current, () => value);
        expect(Number.isInteger(next)).toBe(true);
        expect(next).toBeGreaterThanOrEqual(0);
        expect(next).toBeLessThan(20);
        expect(next).not.toBe(current);
      }
    }
    // Picks from the other 19, skipping over current.
    expect(pickOther(20, 0, () => 0)).toBe(1);
    expect(pickOther(20, 5, () => 0)).toBe(0);
    expect(pickOther(20, 5, () => 0.9999999)).toBe(19);
    expect(pickOther(20, 19, () => 0.9999999)).toBe(18);
  });
});
