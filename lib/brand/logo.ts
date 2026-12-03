/**
 * "IM" monogram built from pixel blocks (PRD: Logo monogram IM, SVG 48×48).
 * Shared by the React logo and scripts/generate-assets.mjs (favicon/apple icon),
 * so this file must stay plain TypeScript without imports.
 */
export const LOGO_ROWS = [
  '###.#...#',
  '.#..##.##',
  '.#..#.#.#',
  '.#..#...#',
  '.#..#...#',
  '.#..#...#',
  '###.#...#',
];

export const LOGO_SIZE = 48;
export const LOGO_RADIUS = 12;
export const LOGO_CELL = 4;

export function logoCells() {
  const cols = LOGO_ROWS[0].length;
  const rows = LOGO_ROWS.length;
  const ox = (LOGO_SIZE - cols * LOGO_CELL) / 2;
  const oy = (LOGO_SIZE - rows * LOGO_CELL) / 2;
  const cells: { x: number; y: number }[] = [];
  LOGO_ROWS.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      if (row[c] === '#') cells.push({ x: ox + c * LOGO_CELL, y: oy + r * LOGO_CELL });
    }
  });
  return cells;
}

/** Standalone SVG markup (used for app/icon.svg). */
export function logoSvg(box = '#1B2030', fg = '#F2EFEA') {
  const rects = logoCells()
    .map((c) => `<rect x="${c.x}" y="${c.y}" width="${LOGO_CELL}" height="${LOGO_CELL}"/>`)
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LOGO_SIZE} ${LOGO_SIZE}" shape-rendering="crispEdges"><rect width="${LOGO_SIZE}" height="${LOGO_SIZE}" rx="${LOGO_RADIUS}" fill="${box}" shape-rendering="geometricPrecision"/><g fill="${fg}">${rects}</g></svg>`;
}
