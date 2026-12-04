import type { FrameCtx, MotionModule } from '../engine';
import { clamp, damp, DEG, lerp, progress } from '../math';
import { eInOut } from '../easing';
import { createStyleWriter, num, px } from '../style';
import { createClouds, type Clouds } from '../clouds';
import { onRendererReady, viewState } from '@/lib/three-bridge';
import type { StoryModule } from './story';

/** View box of the laptop slot / 3D view relative to the laptop width (display centred). */
const VIEW = 1.75;
/** The laptop's visual centre sits ~0.17 laptop widths below the display centre. */
const VISUAL_OFFSET = 0.17;

/**
 * Laptop panel inside #story (p 0.62 → 0.97).
 * Gated: starts only once the wheel has finished and every card has settled;
 * the displayed progress then chases the scroll with a weight of 0.09/frame.
 */
export function createPanelModule(story: StoryModule): MotionModule | null {
  const stage = document.querySelector<HTMLElement>('#story .story-stage');
  const panel = stage?.querySelector<HTMLElement>('.panel');
  if (!stage || !panel) return null;
  const inner = panel.querySelector<HTMLElement>('.panel-inner')!;
  const scene = panel.querySelector<HTMLElement>('.panel-scene')!;
  const canvas = panel.querySelector<HTMLCanvasElement>('.panel-clouds');
  const slot = panel.querySelector<HTMLElement>('.laptop-slot')!;
  const blackout = panel.querySelector<HTMLElement>('.panel-blackout')!;
  const set = createStyleWriter();
  const lap = viewState('laptop');

  let W = 1;
  let H = 1;
  let mobile = false;
  let lapw = 300;
  let n = 1;
  let pd = 0;
  let wordsIn = false;
  let clouds: Clouds | null = null;
  let cloudsSize = '';
  let threeReady = false;

  const offReady = onRendererReady(() => {
    threeReady = true;
    document.documentElement.classList.add('three-ready');
  });

  return {
    measure(ctx: FrameCtx) {
      W = stage.clientWidth;
      H = ctx.H;
      mobile = ctx.scale.mobile;
      lapw = ctx.scale.lapw;
      n = ctx.scale.n;
      cloudsSize = '';
    },

    update(ctx: FrameCtx) {
      const p = story.p;
      const goal = progress(0.62, 0.74, p);
      const target = story.settled || pd > 0.001 ? goal : 0;
      const k = damp(0.09, ctx.dt);
      pd += (target - pd) * k;
      if (Math.abs(target - pd) < 0.0005) pd = target;

      const visible = pd > 0.0005;
      set(panel, 'visibility', visible ? 'visible' : 'hidden');
      lap.visible = false;
      if (!visible) {
        if (wordsIn) {
          wordsIn = false;
          panel.classList.remove('is-in');
        }
        return pd !== target;
      }

      const e = eInOut(pd);
      // Window: desktop 17% × 20% centred 12% above the middle; mobile 42% × 16%, 6% above.
      const ww = lerp((mobile ? 0.42 : 0.17) * W, W, e);
      const wh = lerp((mobile ? 0.16 : 0.2) * H, H, e);
      const cy = lerp(H * (0.5 - (mobile ? 0.06 : 0.12)), H * 0.5, e);
      const left = (W - ww) / 2;
      const top = cy - wh / 2;
      const radius = lerp(14, 0, e);
      set(
        panel,
        'clip-path',
        `inset(${px(top)} ${px(W - left - ww)} ${px(H - top - wh)} ${px(left)} round ${px(radius)})`,
      );
      set(panel, 'opacity', num(clamp(pd / 0.06, 0, 1)));
      set(scene, 'transform', `scale(${num(lerp(1.18, 1, e), 4)})`);

      // Zoom into the laptop screen: q = ((p − 0.88)/0.09)^1.6 × gate (gate opens once the panel is ≥ 90%).
      const gate = clamp((pd - 0.9) / 0.1, 0, 1);
      const q = Math.pow(progress(0.88, 0.97, p), 1.6) * gate;
      const Z = 1 + q * q * 28;
      const dark = progress(0.45, 0.85, q);

      // Laptop: scale 0.5 → 1, yaw −10° → +10° over p 0.74 → 0.88, float ±6n px at 1.6 rad/s.
      const s = lerp(0.5, 1, e);
      const yaw = lerp(-10, 10, eInOut(progress(0.74, 0.88, p)));
      const floatAmp = 6 * n * (1 - clamp(q / 0.15, 0, 1));
      const ax = W / 2;
      const ay = cy - VISUAL_OFFSET * lapw * s + Math.sin(ctx.t * 1.6) * floatAmp;

      set(inner, 'transform-origin', `${px(ax)} ${px(ay)}`);
      set(inner, 'transform', Z > 1.0001 ? `scale(${num(Z, 4)})` : '');
      const size = VIEW * lapw;
      set(
        slot,
        'transform',
        `translate3d(${px(ax - size / 2)},${px(ay - size / 2)},0) scale(${num(s, 4)})`,
      );
      set(blackout, 'opacity', num(dark));

      lap.visible = threeReady && dark < 0.999;
      const vs = size * s * Z;
      lap.rect.x = ax - vs / 2;
      lap.rect.y = ay - vs / 2;
      lap.rect.w = vs;
      lap.rect.h = vs;
      lap.clip = e < 0.999 ? { x: left, y: top, w: ww, h: wh } : null;
      lap.yaw = yaw * DEG;
      lap.scale = lapw;
      lap.dim = dark;

      // Words appear once the panel is full; reset below 90%.
      if (pd >= 0.999 && !wordsIn) {
        wordsIn = true;
        panel.classList.add('is-in');
      } else if (pd < 0.9 && wordsIn) {
        wordsIn = false;
        panel.classList.remove('is-in');
      }

      // Clouds (raw WebGL), only while the panel shows.
      if (canvas && dark < 1) {
        if (!clouds) clouds = createClouds(canvas);
        const key = `${W}x${H}`;
        if (clouds && key !== cloudsSize) {
          cloudsSize = key;
          clouds.resize(W, H);
        }
        clouds?.draw(ctx.t);
      }
      // Float + clouds keep animating while the panel shows; once fully black, rest.
      return dark < 0.999 || pd !== target;
    },

    destroy() {
      offReady();
      lap.visible = false;
      clouds?.destroy();
      clouds = null;
    },
  };
}
