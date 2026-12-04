/**
 * Hero load sequence (PRD "Load sequence hero"). Pure timing + layout maths;
 * the hero module applies the results to the DOM.
 */
import { clamp, progress, type TimedPoint } from './math.ts';
import { eGlide, eInOut, eOut } from './easing.ts';

/** Flying cursor path (t seconds, x %W, y %H), Catmull-Rom. */
export const CURSOR_PATH: TimedPoint[] = [
  { t: 0.33, x: -3, y: 73 },
  { t: 0.45, x: 4, y: 71 },
  { t: 0.6, x: 13, y: 65 },
  { t: 0.7, x: 22, y: 55 },
  { t: 0.8, x: 31, y: 44 },
  { t: 0.87, x: 32.5, y: 47.5 },
  { t: 0.93, x: 26, y: 48 },
  { t: 1.0, x: 21.5, y: 45 },
  { t: 1.07, x: 22.5, y: 51.5 },
  { t: 1.15, x: 27, y: 52 },
];
export const CURSOR_START = 0.33;
/** The cursor lands on the first icon slot. */
export const CURSOR_LAND = 1.27;
/** 1.27–1.33: big cursor shrinks to 0.6 and fades; the pixel cursor replaces it. */
export const CURSOR_OUT = 1.33;

/** Hero cards rise from below: card index → start time. 0.7s each, backOut(1.15). */
export const CARD_RISE: Record<number, number> = {
  5: 0.53,
  2: 0.6,
  0: 0.63,
  1: 0.7,
  3: 0.8,
  4: 0.86,
};
export const RISE_DURATION = 0.7;

/** Pixel icons 2–7 (index 1–6) pop at 1.27 + (0.03 + j×0.07): scale backOut 0.32s, fade 0.12s. */
export const iconPopStart = (index: number) => CURSOR_LAND + 0.03 + (index - 1) * 0.07;
export const ICON_POP = 0.32;
export const ICON_FADE = 0.12;

/** Morph: one character every 0.22s from 1.9s (15 characters → ends at 5.2s). */
export const MORPH_START = 1.9;
export const MORPH_STEP = 0.22;

/** 5.2–5.9: sub-line, chip and badge rise 10px, 0.12s apart. */
export const REVEAL_START = 5.2;
export const REVEAL_STAGGER = 0.12;
export const REVEAL_DURATION = 0.46;
export const INTRO_END = REVEAL_START + 2 * REVEAL_STAGGER + REVEAL_DURATION; // 5.9

export const ICON_COUNT = 7;

export interface MorphMetrics {
  /** Left edge of each character relative to the text start; length = chars + 1 (last = total width). */
  charLeft: number[];
  /** True for spaces. */
  isSpace: boolean[];
  /** Icon size (--ic). */
  ic: number;
  /** Width of the coordinate space the group is centred in. */
  width: number;
}

export interface IconState {
  x: number;
  scaleX: number;
  scaleY: number;
  rot: number;
  brightness: number;
  opacity: number;
}

export interface MorphFrame {
  /** Left edge of the letters (group start). */
  textLeft: number;
  /** Per character reveal 0..1 (clip-path from left to right). */
  reveal: number[];
  icons: IconState[];
}

const lettersBefore = (m: MorphMetrics, k: number) => {
  let n = 0;
  for (let i = 0; i < k; i++) if (!m.isSpace[i]) n++;
  return n;
};

/** Icons left after k characters: ceil(7 × lettersRemaining / 14). */
export function iconsLeft(m: MorphMetrics, k: number) {
  const total = m.isSpace.filter((s) => !s).length;
  return Math.ceil((ICON_COUNT * (total - lettersBefore(m, k))) / total);
}

/** Group layout after k characters: letters, a 1.6× gap, then the remaining icons, centred. */
export function morphLayout(m: MorphMetrics, k: number) {
  const gap = 0.2 * m.ic;
  const n = iconsLeft(m, k);
  const L = m.charLeft[k];
  const lead = L > 0 && n > 0 ? 1.6 * gap : 0;
  const iconsW = n > 0 ? n * m.ic + (n - 1) * gap : 0;
  const left = (m.width - (L + lead + iconsW)) / 2;
  return { left, L, lead, n, gap, consumed: ICON_COUNT - n };
}

/** Full morph state at intro time t (seconds). */
export function morphFrame(m: MorphMetrics, t: number): MorphFrame {
  const chars = m.isSpace.length;
  const s = (t - MORPH_START) / MORPH_STEP;
  const reveal = new Array<number>(chars).fill(0);
  const icons: IconState[] = [];
  const hidden: IconState = { x: 0, scaleX: 1, scaleY: 1, rot: 0, brightness: 1, opacity: 0 };

  if (s >= chars) {
    const end = morphLayout(m, chars);
    reveal.fill(1);
    for (let i = 0; i < ICON_COUNT; i++) icons.push({ ...hidden, x: end.left });
    return { textLeft: end.left, reveal, icons };
  }

  const j = Math.max(0, Math.floor(s));
  const u = s < 0 ? 0 : s - j;
  const a = morphLayout(m, j);
  const b = s < 0 ? a : morphLayout(m, j + 1);
  const e = eGlide(u);
  const textLeft = a.left + (b.left - a.left) * e;
  for (let i = 0; i < j; i++) reveal[i] = 1;
  if (s >= 0) reveal[j] = progress(0.32, 0.9, u);

  const iconX = (lay: ReturnType<typeof morphLayout>, slot: number) =>
    lay.left + lay.L + lay.lead + slot * (m.ic + lay.gap);

  for (let i = 0; i < ICON_COUNT; i++) {
    if (i < a.consumed) {
      icons.push({ ...hidden, x: a.left });
    } else if (i < b.consumed) {
      // The leftmost icon flattens into an ink stroke, spins away and vanishes.
      const start = iconX(a, 0);
      const letterCentre = b.left + (m.charLeft[j] + m.charLeft[j + 1]) / 2 - m.ic / 2;
      const x = start + (letterCentre - start) * eOut(u);
      if (u <= 0.45) {
        const p = eOut(u / 0.45);
        icons.push({
          x,
          scaleX: 1 + 0.25 * p,
          scaleY: 1 - 0.84 * p,
          rot: -28 * p,
          brightness: 1 - p,
          opacity: 1,
        });
      } else {
        const p = eInOut((u - 0.45) / 0.55);
        icons.push({
          x,
          scaleX: 1.25,
          scaleY: 0.16,
          rot: -28 - 62 * p,
          brightness: 0,
          opacity: 1 - p,
        });
      }
    } else {
      const x =
        iconX(a, i - a.consumed) + (iconX(b, i - b.consumed) - iconX(a, i - a.consumed)) * e;
      icons.push({ x, scaleX: 1, scaleY: 1, rot: 0, brightness: 1, opacity: 1 });
    }
  }
  return { textLeft, reveal, icons };
}

/** Icon pop-in before the morph (scale backOut over 0.32s, fade over 0.12s). */
export function iconIntro(index: number, t: number, backOut: (x: number) => number) {
  if (index === 0) {
    const p = progress(CURSOR_LAND, CURSOR_OUT, t);
    return { scale: 0.8 + 0.2 * eOut(p), opacity: p };
  }
  const start = iconPopStart(index);
  return {
    scale: t <= start ? 0 : backOut(clamp((t - start) / ICON_POP, 0, 1)),
    opacity: progress(start, start + ICON_FADE, t),
  };
}
