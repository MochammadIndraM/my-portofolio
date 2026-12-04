import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  iconsLeft,
  morphFrame,
  morphLayout,
  INTRO_END,
  MORPH_START,
  MORPH_STEP,
  type MorphMetrics,
} from './intro.ts';
import { backOut, eGlide } from './easing.ts';
import { catmullRom } from './math.ts';

// "Indra Maulidana" with a fake 10px-per-character font.
const name = 'Indra Maulidana';
const m: MorphMetrics = {
  charLeft: [...name].map((_, i) => i * 10).concat(name.length * 10),
  isSpace: [...name].map((c) => c === ' '),
  ic: 20,
  width: 400,
};

test('15 characters at 0.22s each finish at 5.2s; intro ends at 5.9s', () => {
  assert.ok(Math.abs(MORPH_START + name.length * MORPH_STEP - 5.2) < 1e-9);
  assert.ok(Math.abs(INTRO_END - 5.9) < 1e-9);
});

test('icons left = ceil(7 × lettersRemaining / 14)', () => {
  assert.equal(iconsLeft(m, 0), 7);
  assert.equal(iconsLeft(m, 1), 7);
  assert.equal(iconsLeft(m, 2), 6);
  assert.equal(iconsLeft(m, 15), 0);
});

test('the group stays centred at every step', () => {
  for (let k = 0; k <= 15; k++) {
    const l = morphLayout(m, k);
    const iconsW = l.n > 0 ? l.n * m.ic + (l.n - 1) * l.gap : 0;
    const width = l.L + l.lead + iconsW;
    assert.ok(Math.abs(l.left + width / 2 - m.width / 2) < 1e-9);
  }
});

test('before the morph all 7 icons are spaced 0.2×ic apart; after it only letters remain', () => {
  const before = morphFrame(m, 1.5);
  assert.ok(Math.abs(before.icons[1].x - before.icons[0].x - 1.2 * m.ic) < 1e-9);
  assert.ok(before.reveal.every((r) => r === 0));
  const after = morphFrame(m, 6);
  assert.ok(after.reveal.every((r) => r === 1));
  assert.ok(after.icons.every((i) => i.opacity === 0));
  assert.ok(Math.abs(after.textLeft - (m.width - 150) / 2) < 1e-9);
});

test('a letter opens between 32% and 90% of its step', () => {
  const at = (u: number) => morphFrame(m, MORPH_START + u * MORPH_STEP).reveal[0];
  assert.equal(at(0.3), 0);
  assert.ok(at(0.6) > 0 && at(0.6) < 1);
  assert.equal(at(0.95), 1);
});

test('easing endpoints', () => {
  assert.equal(eGlide(0), 0);
  assert.ok(Math.abs(eGlide(1) - 1) < 1e-9);
  const b = backOut(1.15);
  assert.ok(Math.abs(b(1) - 1) < 1e-12);
  assert.ok(Math.max(...Array.from({ length: 50 }, (_, i) => b(i / 49))) > 1, 'backOut overshoots');
});

test('catmull-rom passes through its control points', () => {
  const pts = [
    { t: 0, x: 0, y: 0 },
    { t: 1, x: 10, y: 5 },
    { t: 2, x: 20, y: 0 },
  ];
  const p = catmullRom(pts, 1);
  assert.ok(Math.abs(p.x - 10) < 1e-9 && Math.abs(p.y - 5) < 1e-9);
});
