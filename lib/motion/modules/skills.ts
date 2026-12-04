import { docRect, sectionProgress, type FrameCtx, type MotionModule } from '../engine';
import { damp, lerp, mulberry32, progress } from '../math';
import { eGlide, eInOut } from '../easing';
import { createStyleWriter, num, px } from '../style';

const DARK = [0x0e, 0x10, 0x16];
const LIGHT = [0xf2, 0xef, 0xea];

/**
 * #skills (220vh, pinned). Local progress s:
 *  0 → 0.15  background #0E1016 → #F2EFEA (text + nav flip at 0.08)
 *  0.10 → 0.50  15 chips fly from seeded random positions (z −400…+200, blur 0–6px) into the grid
 *  0.50 → 0.80  three BNSP certificates open from a centre stack into a row (eGlide)
 * If the stage cannot fit the viewport (small/landscape screens) it scrolls normally instead.
 */
export function createSkillsModule(): MotionModule | null {
  const section = document.getElementById('skills');
  const stage = section?.querySelector<HTMLElement>('.skills-stage');
  const inner = section?.querySelector<HTMLElement>('.skills-inner');
  if (!section || !stage || !inner) return null;
  const chips = Array.from(section.querySelectorAll<HTMLElement>('.chip'));
  const certs = Array.from(section.querySelectorAll<HTMLElement>('.cert'));
  const set = createStyleWriter();
  const fine = window.matchMedia('(pointer: fine)').matches;
  const canBlur = document.documentElement.classList.contains('can-blur');

  const rand = mulberry32(20250604);
  const starts = chips.map(() => ({
    x: (rand() - 0.5) * 0.9,
    y: (rand() - 0.5) * 0.8,
    z: -400 + rand() * 600,
    blur: rand() * 6,
    depth: 0.6 + rand() * 0.8,
  }));
  const disp = chips.map(() => 0);
  let certStart: { x: number; y: number; r: number }[] = [];
  let top = 0;
  let height = 1;
  let pinned = true;
  let light: boolean | null = null;
  let W = 1;
  let H = 1;
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };

  const onPointer = (e: PointerEvent) => {
    ptr.tx = (e.clientX / window.innerWidth) * 2 - 1;
    ptr.ty = (e.clientY / window.innerHeight) * 2 - 1;
  };
  if (fine) window.addEventListener('pointermove', onPointer, { passive: true });

  let navH = 86;
  let fitDirty = true;
  /** Pin only if the content fits under the nav; otherwise scroll normally. */
  const fit = () => {
    section.classList.remove('no-pin');
    pinned = inner.scrollHeight + navH + 24 <= H;
    section.classList.toggle('no-pin', !pinned);
    const r = docRect(section);
    top = r.top;
    height = r.height;
    // Certificates start stacked at the centre of their row
    // (offsetLeft ignores the transforms this module writes).
    const list = certs[0]?.parentElement;
    if (list) {
      certStart = certs.map((c, i) => ({
        x: list.clientWidth / 2 - (c.offsetLeft + c.offsetWidth / 2),
        y: (i - 1) * 8,
        r: [-9, 4, 11][i] ?? 0,
      }));
    }
  };

  return {
    measure(ctx: FrameCtx) {
      W = ctx.W;
      H = ctx.H;
      navH = ctx.scale.navH;
      const r = docRect(section);
      top = r.top;
      height = r.height;
      // The stage skips rendering while far away (content-visibility); its
      // contents are measured once the section gets close.
      fitDirty = true;
    },

    update(ctx: FrameCtx) {
      const { sy } = ctx;
      if (fitDirty && sy + H * 2.5 > top) {
        fitDirty = false;
        fit();
      }
      if (sy + H < top - H * 0.2 || sy > top + height + H * 0.2) return false;
      const s = pinned
        ? sectionProgress(sy, top, height, H)
        : progress(top - H * 0.7, top + height - H * 0.9, sy);

      // Background dark → light; text flips at s = 0.08.
      const b = progress(0, 0.15, s);
      const c = DARK.map((d, i) => Math.round(lerp(d, LIGHT[i], b)));
      set(stage, 'background-color', `rgb(${c[0]} ${c[1]} ${c[2]})`);
      const isLight = s >= 0.08;
      if (isLight !== light) {
        light = isLight;
        section.classList.toggle('is-light', isLight);
      }

      ptr.x += (ptr.tx - ptr.x) * damp(0.08, ctx.dt);
      ptr.y += (ptr.ty - ptr.y) * damp(0.08, ctx.dt);

      let busy = Math.abs(ptr.tx - ptr.x) > 0.001 || Math.abs(ptr.ty - ptr.y) > 0.001;
      const target = eInOut(progress(0.1, 0.5, s));
      chips.forEach((el, i) => {
        const k = damp(0.07 + (i % 5) * 0.01, ctx.dt);
        disp[i] += (target - disp[i]) * k;
        if (Math.abs(target - disp[i]) < 0.0005) disp[i] = target;
        else busy = true;
        const u = disp[i];
        const st = starts[i];
        const inv = 1 - u;
        const par = fine ? 8 * st.depth * u : 0;
        set(
          el,
          'transform',
          `translate3d(${px(st.x * W * inv + ptr.x * par)},${px(st.y * H * inv + ptr.y * par)},${px(st.z * inv)})`,
        );
        set(el, 'opacity', num(progress(0, 0.3, u)));
        if (canBlur) set(el, 'filter', inv > 0.01 ? `blur(${num(st.blur * inv, 2)}px)` : '');
      });

      const cu = eGlide(progress(0.5, 0.8, s));
      const show = progress(0.42, 0.52, s);
      certs.forEach((el, i) => {
        const st = certStart[i];
        if (!st) return;
        const inv = 1 - cu;
        set(
          el,
          'transform',
          `translate3d(${px(st.x * inv)},${px(st.y * inv)},0) rotate(${num(st.r * inv, 2)}deg)`,
        );
        set(el, 'opacity', num(show));
      });
      return busy;
    },

    destroy() {
      window.removeEventListener('pointermove', onPointer);
    },
  };
}
