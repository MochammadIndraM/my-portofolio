import { test } from 'node:test';
import assert from 'node:assert/strict';
import { angleStep, fanPose, riseStartPose } from './poses.ts';
import { computeScale } from './scale.ts';

const desktop = computeScale(1440, 900);
const mobile = computeScale(375, 812);
const D = { W: 1440, H: 900, cw: desktop.cw, mobile: false };
const M = { W: 375, H: 812, cw: mobile.cw, mobile: true };

test('scale matches the PRD reference values', () => {
  assert.equal(desktop.mobile, false);
  assert.ok(Math.abs(desktop.hfs - 106.56) < 0.01, 'hfs ≈ 106px at 1440×900');
  assert.equal(desktop.cw, 218);
  assert.equal(mobile.mobile, true);
  assert.equal(computeScale(812, 375).mobile, false, 'landscape phones use desktop');
});

test('angle step leaves ~5% of a card width between neighbours', () => {
  const R = 900;
  const step = angleStep(R, 218);
  const chord = 2 * R * Math.sin(step / 2);
  assert.ok(Math.abs(chord - 1.05 * 218) < 1e-6);
});

test('fan is symmetric around its centre and cards 6–11 wait hidden', () => {
  const a = fanPose(0, D);
  const b = fanPose(5, D);
  assert.ok(Math.abs(a[2] + b[2]) < 1e-9, 'rotations mirror');
  const cx = 1440 * 0.55 - 1440 * 0.02;
  assert.ok(Math.abs(a[0] - cx + (b[0] - cx)) < 1e-6, 'x mirrors around the fan centre');
  assert.deepEqual(fanPose(8, D), [720, 1260, 0, 1, 0]);
});

test('mobile fan is centred and shifted down by cw×0.2', () => {
  const a = fanPose(2, M);
  const b = fanPose(3, M);
  assert.ok(Math.abs((a[0] + b[0]) / 2 - 375 / 2) < 1e-6);
  assert.ok(a[1] > 812 * 0.86);
});

test('rise starts below the screen, rotated +8°', () => {
  const target = fanPose(2, D);
  const start = riseStartPose(target, D);
  assert.equal(start[1], 900 + 218 * 1.2);
  assert.equal(start[2], target[2] + 8);
});
