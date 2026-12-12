// PRD 5.1 Quote on load: every quote can come up (TDD test plan, row 5.1).
import { describe, expect, it } from 'vitest';
import { pickIndex } from '../../site/pick.js';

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
