// =====================================================================
// HONEYCOMB GEOMETRY
// - position of each state in the grid (tile map: neighbors as in reality,
//   but all cells are equal, so small states are as visible as large ones)
// - hexagon shape and "honey level": the hexagon cut by a horizontal line.
//   The cut is computed by hand (no clipPath, which leaves jagged edges in Chrome).
// =====================================================================

// [column, row] by state code. Odd rows are shifted half a cell to the right.
export const GRID: Record<string, [number, number]> = {
  AK: [0, 0], ME: [10, 0],
  WI: [5, 1], VT: [9, 1], NH: [10, 1],
  WA: [0, 2], ID: [1, 2], MT: [2, 2], ND: [3, 2], MN: [4, 2], IL: [5, 2], MI: [6, 2], NY: [8, 2], MA: [9, 2],
  OR: [0, 3], NV: [1, 3], WY: [2, 3], SD: [3, 3], IA: [4, 3], IN: [5, 3], OH: [6, 3], PA: [7, 3], NJ: [8, 3], CT: [9, 3], RI: [10, 3],
  CA: [0, 4], UT: [1, 4], CO: [2, 4], NE: [3, 4], MO: [4, 4], KY: [5, 4], WV: [6, 4], VA: [7, 4], MD: [8, 4], DE: [9, 4],
  AZ: [1, 5], NM: [2, 5], KS: [3, 5], AR: [4, 5], TN: [5, 5], NC: [6, 5], SC: [7, 5],
  OK: [3, 6], LA: [4, 6], MS: [5, 6], AL: [6, 6], GA: [7, 6],
  HI: [0, 7], TX: [3, 7], FL: [8, 7],
};

// Full names, for the panel and for screen readers
export const NAMES: Record<string, string> = {
  AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado', CT: 'Connecticut',
  DE: 'Delaware', FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa',
  KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan',
  MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire',
  NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio',
  OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina', SD: 'South Dakota',
  TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont', VA: 'Virginia', WA: 'Washington', WV: 'West Virginia',
  WI: 'Wisconsin', WY: 'Wyoming',
};

// Hexagon radius (center → vertex) and grid step
export const R = 30;
export const W = Math.sqrt(3) * R; // width of a pointy-top hexagon
export const ROW = 1.5 * R; // vertical distance between rows
export const GAP = 3; // space between cells

export function center(col: number, row: number): [number, number] {
  return [W / 2 + 4 + col * W + (row % 2 ? W / 2 : 0), R + 4 + row * ROW];
}

type Pt = [number, number];

// Vertices of the pointy-top hexagon, reduced by GAP to leave a gap between cells
function hexPoints(r = R - GAP / 2): Pt[] {
  return [-90, -30, 30, 90, 150, 210].map((a) => {
    const rad = (a * Math.PI) / 180;
    return [r * Math.cos(rad), r * Math.sin(rad)];
  });
}
const HEX = hexPoints();

const toPath = (pts: Pt[]) =>
  pts.length ? 'M' + pts.map((p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join('L') + 'Z' : '';

export const hexPath = toPath(HEX);

// Honey: part of the hexagon below the line y = threshold (Sutherland-Hodgman algorithm on one side).
// level goes from 0 (empty) to 1 (full).
export function honeyPath(level: number): string {
  const top = HEX[0][1];
  const bottom = HEX[3][1];
  const y0 = bottom - Math.max(0, Math.min(1, level)) * (bottom - top);
  const out: Pt[] = [];
  for (let i = 0; i < HEX.length; i++) {
    const a = HEX[i];
    const b = HEX[(i + 1) % HEX.length];
    const aIn = a[1] >= y0;
    const bIn = b[1] >= y0;
    if (aIn) out.push(a);
    if (aIn !== bIn) {
      const t = (y0 - a[1]) / (b[1] - a[1]);
      out.push([a[0] + t * (b[0] - a[0]), y0]);
    }
  }
  return toPath(out);
}

// Overall size of the map (for the viewBox)
export const MAP_W = center(10, 1)[0] + W / 2 + 4;
export const MAP_H = center(0, 7)[1] + R + 4;
