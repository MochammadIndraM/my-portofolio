import { docRect, sectionProgress, type FrameCtx, type MotionModule } from '../engine';
import { clamp, damp } from '../math';
import { backOut115 } from '../easing';
import { fanPose, lerpPose, riseStartPose, type Pose, type StageDims } from '../poses';
import { CARD_RISE, RISE_DURATION } from '../intro';
import { createStyleWriter, num, px } from '../style';
import type { IntroState } from './intro-state';

/**
 * #story stage: the 12 cards. Phase 2 = hero fan + intro rise.
 * Each card's displayed pose eases toward its target with
 * k = 1 − (1 − w)^(dt/16.67), w = 0.055 + (i mod 4) × 0.008.
 */
export function createStoryModule(intro: IntroState): MotionModule | null {
  const story = document.getElementById('story');
  const stage = story?.querySelector<HTMLElement>('.story-stage');
  if (!story || !stage) return null;
  const items = Array.from(stage.querySelectorAll<HTMLElement>('.card-item'));
  const set = createStyleWriter();
  const disp: Pose[] = [];
  let dims: StageDims = { W: 1, H: 1, cw: 1, mobile: false };
  let top = 0;
  let height = 1;
  let ready = false;
  let active = false;

  const targetOf = (i: number): Pose => fanPose(i, dims);

  const write = (i: number, p: Pose) => {
    const el = items[i];
    set(el, 'transform', `translate3d(${px(p[0])},${px(p[1])},0) rotate(${num(p[2], 3)}deg) scale(${num(p[3], 4)})`);
    set(el, 'opacity', num(p[4]));
    set(el, 'visibility', p[4] < 0.01 ? 'hidden' : '');
  };

  const snap = () => {
    items.forEach((_, i) => {
      disp[i] = targetOf(i);
      write(i, disp[i]);
    });
  };
  intro.onSkip(snap);

  return {
    measure(ctx: FrameCtx) {
      const r = docRect(story);
      top = r.top;
      height = r.height;
      dims = { W: stage.clientWidth, H: ctx.H, cw: ctx.scale.cw, mobile: ctx.scale.mobile };
      if (!ready) {
        ready = true;
        items.forEach((_, i) => {
          const target = targetOf(i);
          disp[i] = intro.enabled && CARD_RISE[i] !== undefined ? riseStartPose(target, dims) : target;
          write(i, disp[i]);
        });
      }
    },

    update(ctx: FrameCtx) {
      const p = sectionProgress(ctx.sy, top, height, ctx.H);
      const onScreen = ctx.sy < top + height && ctx.sy + ctx.H > top;
      if (onScreen !== active) {
        active = onScreen;
        stage.classList.toggle('is-active', active);
      }
      void p;
      const t = intro.time(ctx);
      let busy = false;
      for (let i = 0; i < items.length; i++) {
        const target = targetOf(i);
        const riseAt = CARD_RISE[i];
        if (t !== Infinity && riseAt !== undefined && t < riseAt + RISE_DURATION) {
          const u = clamp((t - riseAt) / RISE_DURATION, 0, 1);
          disp[i] = lerpPose(riseStartPose(target, dims), target, backOut115(u));
          busy = true;
        } else {
          const k = damp(0.055 + (i % 4) * 0.008, ctx.dt);
          const d = disp[i];
          let moving = false;
          for (let c = 0; c < 5; c++) {
            const delta = target[c] - d[c];
            if (Math.abs(delta) > (c < 2 ? 0.05 : 0.001)) {
              d[c] += delta * k;
              moving = true;
            } else d[c] = target[c];
          }
          if (moving) busy = true;
        }
        write(i, disp[i]);
      }
      return busy;
    },

    snap,
  };
}
