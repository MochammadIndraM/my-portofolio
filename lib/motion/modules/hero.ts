import type { FrameCtx, MotionModule } from '../engine';
import { catmullRom, clamp, lerp, progress, type TimedPoint } from '../math';
import { backOut115, eOut } from '../easing';
import {
  CURSOR_LAND,
  CURSOR_OUT,
  CURSOR_PATH,
  CURSOR_START,
  iconIntro,
  morphFrame,
  MORPH_START,
  REVEAL_DURATION,
  REVEAL_STAGGER,
  REVEAL_START,
  type MorphMetrics,
} from '../intro';
import { createStyleWriter, num, px } from '../style';
import { CURSOR_AXIS_DEG, CURSOR_TIP } from '@/components/home/FlyingCursor';
import type { IntroState } from './intro-state';

/**
 * Hero: flying cursor → pixel icons → icons morph into "Indra Maulidana" →
 * sub-line/chip/badge. Afterwards each headline block fades 1→0 while its top
 * moves from navH + 1.9×fs to navH + 0.55×fs, so it is gone before the nav.
 */
export function createHeroModule(intro: IntroState): MotionModule | null {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return null;
  const wrap = hero.querySelector<HTMLElement>('.hero-title-wrap')!;
  const text = hero.querySelector<HTMLElement>('.hero-text')!;
  const sub = hero.querySelector<HTMLElement>('.hero-sub')!;
  const chipRow = hero.querySelector<HTMLElement>('.hero-chips')!;
  const chars = Array.from(text.querySelectorAll<HTMLElement>('.ch'));
  const icons = Array.from(hero.querySelectorAll<HTMLElement>('.hero-icon'));
  const cursor = hero.querySelector<HTMLElement>('.hero-cursor');
  const reveals = [sub, ...Array.from(chipRow.children as HTMLCollectionOf<HTMLElement>)];
  const fadeEls = [wrap, sub, chipRow];
  const set = createStyleWriter();

  let metrics: MorphMetrics = { charLeft: [0], isSpace: [], ic: 1, width: 1 };
  let textLeft0 = 0;
  let path: TimedPoint[] = [];
  let fadeTops = [0, 0, 0];
  let navH = 86;
  let hfs = 100;
  let ended = false;

  const fadeFor = (index: number, sy: number) =>
    clamp((fadeTops[index] - sy - (navH + 0.55 * hfs)) / (1.35 * hfs), 0, 1);

  const renderEnd = (ctx: FrameCtx) => {
    if (!ended) {
      ended = true;
      set(text, 'transform', '');
      chars.forEach((c) => set(c, 'clip-path', ''));
      icons.forEach((el) => set(el, 'opacity', '0'));
      set(cursor, 'opacity', '0');
      reveals.forEach((el) => {
        set(el, 'transform', '');
        set(el, 'opacity', '');
      });
    }
    fadeEls.forEach((el, i) => set(el, 'opacity', num(fadeFor(i, ctx.sy))));
  };

  return {
    measure(ctx) {
      navH = ctx.scale.navH;
      hfs = ctx.scale.hfs;
      const heroRect = hero.getBoundingClientRect();
      const wr = wrap.getBoundingClientRect();
      const tr = text.getBoundingClientRect();
      const charLeft = chars.map((c) => c.getBoundingClientRect().left - tr.left);
      charLeft.push(tr.width);
      metrics = {
        charLeft,
        isSpace: chars.map((c) => c.classList.contains('ch-space')),
        ic: ctx.scale.ic,
        width: wr.width,
      };
      textLeft0 = (wr.width - tr.width) / 2;
      const iconTop = (wr.height - ctx.scale.ic) / 2;
      icons.forEach((el) => (el.style.top = px(iconTop)));
      fadeTops = fadeEls.map((el) => el.getBoundingClientRect().top + window.scrollY);

      // Cursor path in hero px; the final point is the tip of the first icon slot.
      const first = morphFrame(metrics, 0).icons[0].x;
      const tip = ctx.scale.ic / 18;
      path = [
        ...CURSOR_PATH.map((p) => ({ t: p.t, x: (p.x / 100) * ctx.W, y: (p.y / 100) * ctx.H })),
        {
          t: CURSOR_LAND,
          x: wr.left - heroRect.left + first + tip,
          y: wr.top - heroRect.top + iconTop + tip,
        },
      ];
    },

    update(ctx) {
      const t = intro.time(ctx);
      if (t === Infinity) {
        renderEnd(ctx);
        return false;
      }
      ended = false;

      // Letters + icons stay one centred group that glides with eGlide.
      const frame = morphFrame(metrics, t);
      set(text, 'transform', `translate3d(${px(frame.textLeft - textLeft0)},0,0)`);
      chars.forEach((c, i) => {
        const r = frame.reveal[i];
        set(
          c,
          'clip-path',
          r >= 1 ? 'none' : `inset(-0.2em ${num((1 - r) * 100, 2)}% -0.2em -0.2em)`,
        );
      });
      const morphing = t >= MORPH_START;
      icons.forEach((el, i) => {
        const pop = iconIntro(i, t, backOut115);
        const s = frame.icons[i];
        set(
          el,
          'transform',
          `translate3d(${px(s.x)},0,0) rotate(${num(s.rot, 2)}deg) scale(${num(s.scaleX * pop.scale)},${num(s.scaleY * pop.scale)})`,
        );
        set(el, 'opacity', num(pop.opacity * (morphing ? s.opacity : 1)));
        set(el, 'filter', s.brightness < 1 ? `brightness(${num(s.brightness)})` : '');
      });

      // Flying cursor: tip leads along the Catmull-Rom path, lands upright, then shrinks away.
      if (cursor) {
        const tipPx = 62 * ctx.scale.u * CURSOR_TIP;
        if (t < CURSOR_START || t > CURSOR_OUT) {
          set(cursor, 'opacity', '0');
        } else {
          const p = catmullRom(path, Math.min(t, CURSOR_LAND));
          let rot = 0;
          if (t < CURSOR_LAND) {
            const dir = (Math.atan2(p.dy, p.dx) * 180) / Math.PI - CURSOR_AXIS_DEG;
            rot = lerp(dir, 0, eOut(progress(1.15, CURSOR_LAND, t)));
          }
          const out = progress(CURSOR_LAND, CURSOR_OUT, t);
          set(
            cursor,
            'transform',
            `translate3d(${px(p.x - tipPx)},${px(p.y - tipPx)},0) rotate(${num(rot, 2)}deg) scale(${num(1 - 0.4 * out)})`,
          );
          set(cursor, 'opacity', num(1 - out));
        }
      }

      // Sub-line, chip and badge rise 10px, 0.12s apart.
      reveals.forEach((el, k) => {
        const start = REVEAL_START + k * REVEAL_STAGGER;
        const e = eOut(progress(start, start + REVEAL_DURATION, t));
        set(el, 'opacity', num(e));
        set(el, 'transform', `translate3d(0,${px(10 * (1 - e))},0)`);
      });
      set(wrap, 'opacity', num(fadeFor(0, ctx.sy)));
      return true;
    },
  };
}
