// BEE DEMO: honeycomb geometry and consistency of the USDA data.
import { describe, expect, it } from 'vitest';
import data from '../src/demos/bees/bees.json';
import * as geometry from '../src/demos/bees/geometry';

const { hexPath, honeyPath } = geometry;
// Highest point (smallest y) reached by a path
const top = (path: string) => Math.min(...[...path.matchAll(/,(-?[\d.]+)/g)].map(([, y]) => Number(y)));

describe('honeyPath', () => {
  it('is the whole hexagon when full', () => {
    expect(top(honeyPath(1))).toBeCloseTo(top(hexPath), 1);
  });

  it('stops at the center when half full', () => {
    expect(top(honeyPath(0.5))).toBeCloseTo(0, 1);
  });

  it('rises with the level', () => {
    const tops = [0.1, 0.3, 0.6, 0.9].map((level) => top(honeyPath(level)));
    expect(tops).toEqual([...tops].sort((a, b) => b - a));
  });

  it('keeps levels outside 0-1 within the hexagon', () => {
    expect(honeyPath(2)).toBe(honeyPath(1));
    expect(honeyPath(-1)).toBe(honeyPath(0));
  });
});

describe('bee data', () => {
  const peak = data.peak as Record<string, number>;
  const periods = data.periods as unknown as { y: number; q: number; s: Record<string, number[]> }[];

  it('has quarters in chronological order, without duplicates', () => {
    const keys = periods.map((p) => p.y * 10 + p.q);
    expect(keys).toEqual([...new Set(keys)].sort((a, b) => a - b));
  });

  it('has state percentages that match the counts', () => {
    const wrong = periods.flatMap((p) =>
      Object.entries(p.s)
        .filter(([, [, lost, lostPct, , max]]) => lostPct !== null && max && Math.abs((100 * lost) / max - lostPct) > 1.01)
        .map(([code]) => `${code} ${p.y} Q${p.q}`),
    );
    expect(wrong).toEqual([]);
  });

  it('never exceeds the peak of a state', () => {
    for (const p of periods) for (const [code, [colonies]] of Object.entries(p.s)) expect(colonies).toBeLessThanOrEqual(peak[code]);
  });
});
