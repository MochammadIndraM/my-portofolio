/**
 * The 7 front-end pixel icons (9×9) from the PRD, top to bottom.
 * k = ink #1B2030 · b = pixel-blue #7C9CF0 · w = white · p = peach #F3BCA4 · . = empty
 */
export const PIXEL_PALETTE = {
  k: '#1B2030',
  b: '#7C9CF0',
  w: '#FFFFFF',
  p: '#F3BCA4',
} as const;

export type PixelColor = keyof typeof PIXEL_PALETTE;

export const PIXEL_ICONS: { name: string; rows: string[] }[] = [
  {
    name: 'cursor',
    rows: [
      'k........',
      'kk.......',
      'kbk......',
      'kbbk.....',
      'kbwbk....',
      'kbwwbk...',
      'kbbkkkk..',
      'kk.kbk...',
      '....kk...',
    ],
  },
  {
    name: 'code',
    rows: [
      '.........',
      '.....b...',
      '..k..bk..',
      '.k..b..k.',
      'k...b...k',
      '.k..b..k.',
      '..kb..k..',
      '...b.....',
      '.........',
    ],
  },
  {
    name: 'browser',
    rows: [
      'kkkkkkkkk',
      'kpkbkwkkk',
      'kkkkkkkkk',
      'kwwwwwwwk',
      'kwbbbwwwk',
      'kwwwwwwwk',
      'kwbbwppwk',
      'kwwwwwwwk',
      'kkkkkkkkk',
    ],
  },
  {
    name: 'checkbox',
    rows: [
      'kkkkkkkkk',
      'kwwwwwwwk',
      'kwwwwwwbk',
      'kwwwwwbbk',
      'kwbwwbbwk',
      'kwbbbbwwk',
      'kwwbbwwwk',
      'kwwwwwwwk',
      'kkkkkkkkk',
    ],
  },
  {
    name: 'phone',
    rows: [
      '..kkkkk..',
      '..kwwwk..',
      '..kbbbk..',
      '..kbwbk..',
      '..kbbbk..',
      '..kpbbk..',
      '..kbbbk..',
      '..kwkwk..',
      '..kkkkk..',
    ],
  },
  {
    name: 'components',
    rows: [
      'kkkk.kkkk',
      'kbbk.kppk',
      'kbbk.kppk',
      'kkkk.kkkk',
      '.........',
      'kkkk.kkkk',
      'kwwk.kbbk',
      'kwwk.kbbk',
      'kkkk.kkkk',
    ],
  },
  {
    name: 'globe',
    rows: [
      '..kkkkk..',
      '.kbbkbbk.',
      'kbwbkbbbk',
      'kbbbkbbbk',
      'kkkkkkkkk',
      'kbbbkbbbk',
      'kbbbkbbbk',
      '.kbbkbbk.',
      '..kkkkk..',
    ],
  },
];

/** Merges horizontal runs of the same colour into one rect (cell size 1.02 to avoid hairlines). */
export function pixelRuns(rows: string[]) {
  const runs: { x: number; y: number; w: number; c: PixelColor }[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const c = row[x];
      if (c === '.') {
        x++;
        continue;
      }
      let end = x + 1;
      while (end < row.length && row[end] === c) end++;
      runs.push({ x, y, w: end - x, c: c as PixelColor });
      x = end;
    }
  });
  return runs;
}
