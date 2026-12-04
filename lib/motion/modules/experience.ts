import { docRect, type FrameCtx, type MotionModule } from '../engine';
import { clamp } from '../math';
import { eOut } from '../easing';
import { createStyleWriter, num, px } from '../style';

/**
 * #experience: the SVG line draws with scroll (stroke-dashoffset), each dot
 * lights when its card passes 50% of the viewport, the active period rolls its
 * year digits, cards reveal at 20% visibility, stats count up once (1.2s eOut),
 * decor stickers move Δscroll × (depth − 1).
 */
export function createExperienceModule(): MotionModule | null {
  const section = document.getElementById('experience');
  if (!section) return null;
  const track = section.querySelector<HTMLElement>('.exp-track')!;
  const lineFg = section.querySelector<SVGLineElement>('.exp-line-fg');
  const items = Array.from(section.querySelectorAll<HTMLElement>('.exp-item'));
  const dots = items.map((li) => li.querySelector<HTMLElement>('.exp-dot')!);
  const cards = items.map((li) => li.querySelector<HTMLElement>('.exp-card')!);
  const counters = items.map((li) => Array.from(li.querySelectorAll<HTMLElement>('[data-count]')));
  const decor = Array.from(section.querySelectorAll<HTMLElement>('.exp-deco'));
  const period = {
    sm: section.querySelector<HTMLElement>('[data-part="sm"]'),
    em: section.querySelector<HTMLElement>('[data-part="em"]'),
    sy: section.querySelector<HTMLElement>('[data-part="sy"]'),
    ey: section.querySelector<HTMLElement>('[data-part="ey"]'),
  };
  const set = createStyleWriter();

  let top = 0;
  let height = 1;
  let trackTop = 0;
  let trackH = 1;
  let dotTops: number[] = [];
  let cardGeom: { top: number; h: number }[] = [];
  let decorY: number[] = [];
  const revealed = items.map(() => false);
  const countStart: (number | null)[] = items.map(() => null);
  let active = 0;

  counters.flat().forEach((el) => (el.textContent = '0'));

  const setDigits = (el: HTMLElement | null, year: string) => {
    el?.querySelectorAll<HTMLElement>('.rd-col').forEach((col, i) =>
      col.style.setProperty('--d', year[i] ?? '0'),
    );
  };
  const setMonth = (el: HTMLElement | null, text: string) => {
    if (!el || el.textContent === text) return;
    el.classList.add('is-swapping');
    window.setTimeout(() => {
      el.textContent = text;
      el.classList.remove('is-swapping');
    }, 200);
  };
  const showPeriod = (i: number) => {
    const [sm, sy, em, ey] = (items[i].dataset.period ?? '').split('|');
    setMonth(period.sm, sm);
    setMonth(period.em, em);
    setDigits(period.sy, sy);
    setDigits(period.ey, ey);
  };

  return {
    measure() {
      const r = docRect(section);
      top = r.top;
      height = r.height;
      const t = docRect(track);
      trackTop = t.top;
      trackH = t.height;
      dotTops = dots.map((d) => docRect(d).top);
      cardGeom = cards.map((c) => {
        const g = docRect(c);
        return { top: g.top - (revealed[cards.indexOf(c)] ? 0 : 40), h: g.height };
      });
      decorY = decor.map((d) => {
        const g = docRect(d);
        return g.top + g.height / 2;
      });
    },

    update(ctx: FrameCtx) {
      const { sy, H } = ctx;
      if (sy + H < top - H * 0.2 || sy > top + height + H * 0.2) return false;
      const mid = sy + H * 0.5;

      if (lineFg)
        set(lineFg, 'stroke-dashoffset', num(1 - clamp((mid - trackTop) / trackH, 0, 1), 4));

      let lit = 0;
      dots.forEach((d, i) => {
        const on = dotTops[i] < mid;
        if (on) lit = i;
        if (on !== d.hasAttribute('data-lit')) d.toggleAttribute('data-lit', on);
      });
      if (lit !== active) {
        active = lit;
        showPeriod(lit);
      }

      let busy = false;
      cards.forEach((_, i) => {
        const g = cardGeom[i];
        if (!revealed[i] && g && g.top + g.h * 0.2 < sy + H) {
          revealed[i] = true;
          items[i].classList.add('is-in');
          if (counters[i].length) countStart[i] = ctx.t;
        }
        const start = countStart[i];
        if (start !== null) {
          const k = eOut(clamp((ctx.t - start) / 1.2, 0, 1));
          counters[i].forEach((el) => {
            const v = String(Math.round(Number(el.dataset.count) * k));
            if (el.textContent !== v) el.textContent = v;
          });
          if (k >= 1) countStart[i] = null;
          else busy = true;
        }
      });

      decor.forEach((el, i) => {
        const depth = Number(el.dataset.depth ?? 1);
        set(el, 'transform', `translate3d(0,${px(-(mid - decorY[i]) * (depth - 1))},0)`);
      });
      return busy;
    },
  };
}
