import { describe, expect, it } from 'vitest';
import { SeededRng, hashSeed } from '../src/engine/rng';

describe('SeededRng', () => {
  it('produces identical sequences for the same seed', () => {
    const a = new SeededRng(1997);
    const b = new SeededRng(1997);
    const seqA = Array.from({ length: 20 }, () => a.next());
    const seqB = Array.from({ length: 20 }, () => b.next());
    expect(seqA).toEqual(seqB);
  });

  it('produces different sequences for different seeds', () => {
    const a = new SeededRng(1997);
    const b = new SeededRng(1998);
    expect(a.next()).not.toEqual(b.next());
  });

  it('restores exact continuation from serialized state', () => {
    const a = new SeededRng(42);
    a.next();
    a.next();
    const saved = a.getState();

    const b = new SeededRng(saved);
    expect(b.next()).toBe(a.next());
    expect(b.int(1, 100)).toBe(a.int(1, 100));
  });

  it('keeps int() and float() within bounds', () => {
    const rng = new SeededRng(hashSeed('anchor-store'));
    for (let i = 0; i < 200; i++) {
      const n = rng.int(3, 7);
      expect(n).toBeGreaterThanOrEqual(3);
      expect(n).toBeLessThanOrEqual(7);
      expect(Number.isInteger(n)).toBe(true);

      const f = rng.float(0.15, 0.25);
      expect(f).toBeGreaterThanOrEqual(0.15);
      expect(f).toBeLessThan(0.25);
    }
  });

  it('handles chance(0) and chance(100) edge cases', () => {
    const rng = new SeededRng(123);
    for (let i = 0; i < 50; i++) {
      expect(rng.chance(0)).toBe(false);
      expect(rng.chance(100)).toBe(true);
    }
  });

  it('throws on pick() from empty array', () => {
    const rng = new SeededRng(1);
    expect(() => rng.pick([])).toThrow();
  });
});
