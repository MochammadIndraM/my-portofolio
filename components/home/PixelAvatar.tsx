/**
 * 32×32 pixel avatar (PRD option B) used until a real portrait exists.
 * Built from simple shapes on a grid, then outlined in ink — no image file.
 */
type Px = 'k' | 's' | 'h' | 'b' | 'w' | 'p' | null;

const COLORS: Record<Exclude<Px, null>, string> = {
  k: '#1b2030',
  s: '#f3bca4',
  h: '#2b3245',
  b: '#7c9cf0',
  w: '#ffffff',
  p: '#e8947a',
};

const N = 32;
const inEllipse = (x: number, y: number, cx: number, cy: number, rx: number, ry: number) =>
  ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1;

function paint(): Px[][] {
  const g: Px[][] = Array.from({ length: N }, () => Array<Px>(N).fill(null));
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      if (inEllipse(x, y, 16, 34, 13, 10)) g[y][x] = 'b';
      if (x >= 14 && x <= 17 && y >= 19 && y <= 25) g[y][x] = 's';
      if (inEllipse(x, y, 16, 13.6, 6.6, 7.6)) g[y][x] = 's';
      const hair =
        inEllipse(x, y, 16, 11.4, 7.4, 7.4) && (y <= 9 || ((x <= 9 || x >= 22) && y <= 14));
      if (hair) g[y][x] = 'h';
      // Collar.
      if (
        y >= 25 &&
        y <= 28 &&
        Math.abs(x + 0.5 - 16) <= 28.5 - y &&
        Math.abs(x + 0.5 - 16) >= 26.5 - y
      )
        g[y][x] = 'w';
    }
  }
  g[14][13] = 'k';
  g[14][18] = 'k';
  g[16][12] = 'p';
  g[16][19] = 'p';
  g[17][15] = 'k';
  g[17][16] = 'k';
  // Ink outline around the silhouette.
  const out = g.map((row) => [...row]);
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      if (g[y][x]) continue;
      const near = [
        [0, 1],
        [1, 0],
        [0, -1],
        [-1, 0],
      ].some(([dx, dy]) => g[y + dy]?.[x + dx]);
      if (near) out[y][x] = 'k';
    }
  }
  return out;
}

const grid = paint();

export function PixelAvatar() {
  const rects: { x: number; y: number; w: number; c: string }[] = [];
  grid.forEach((row, y) => {
    let x = 0;
    while (x < N) {
      const c = row[x];
      if (!c) {
        x++;
        continue;
      }
      let e = x + 1;
      while (e < N && row[e] === c) e++;
      rects.push({ x, y, w: e - x, c: COLORS[c] });
      x = e;
    }
  });
  return (
    <svg
      className="pixel-avatar"
      viewBox="0 0 32 32"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {rects.map((r) => (
        <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.w + 0.02} height={1.02} fill={r.c} />
      ))}
    </svg>
  );
}
