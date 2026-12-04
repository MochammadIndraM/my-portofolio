import { docRect, sectionProgress, type FrameCtx, type MotionModule } from '../engine';
import { clamp, progress } from '../math';
import { eOut } from '../easing';
import { createStyleWriter, num, px } from '../style';

/**
 * #about: three-layer portrait parallax (shape 0.85, photo 1.0, sticker 1.15),
 * summary words light from opacity 0.15 → 1 over section progress 0.1 → 0.6,
 * GPA counts 0.00 → 3.88 once in 1.4s when the education card is visible.
 */
export function createAboutModule(): MotionModule | null {
  const section = document.getElementById('about');
  if (!section) return null;
  const layers = Array.from(section.querySelectorAll<HTMLElement>('.portrait [data-depth]'));
  const words = Array.from(section.querySelectorAll<HTMLElement>('.about-word'));
  const gpa = section.querySelector<HTMLElement>('[data-gpa]');
  const edu = section.querySelector<HTMLElement>('.about-edu');
  const set = createStyleWriter();
  const target = Number(gpa?.dataset.gpa ?? 0);

  let top = 0;
  let height = 1;
  let layerY: number[] = [];
  let eduTop = 0;
  let gpaStart: number | null = null;
  let gpaDone = false;
  if (gpa) gpa.textContent = '0.00';

  return {
    measure() {
      const r = docRect(section);
      top = r.top;
      height = r.height;
      layerY = layers.map((el) => {
        const g = docRect(el);
        return g.top + g.height / 2;
      });
      if (edu) eduTop = docRect(edu).top;
    },

    update(ctx: FrameCtx) {
      const { sy, H } = ctx;
      if (sy + H < top - H * 1.2 || sy > top + height + H * 0.3) {
        words.forEach((w) => set(w, 'opacity', ''));
        return false;
      }
      const mid = sy + H * 0.5;
      layers.forEach((el, i) => {
        const speed = Number(el.dataset.depth ?? 1);
        set(el, 'translate', `0 ${px((mid - layerY[i]) * (1 - speed))}`);
      });

      // Dim words only once the section is near (off-screen text stays fully readable,
      // e.g. for audits run at the top of the page).
      const p = sectionProgress(sy, top, height, H);
      const near = sy + H * 2 > top;
      const lit = progress(0.1, 0.6, p) * words.length;
      words.forEach((w, i) =>
        set(w, 'opacity', near ? num(0.15 + 0.85 * clamp(lit - i, 0, 1)) : ''),
      );

      let busy = false;
      if (gpa && !gpaDone) {
        if (gpaStart === null && eduTop < sy + H * 0.85) gpaStart = ctx.t;
        if (gpaStart !== null) {
          const k = eOut(clamp((ctx.t - gpaStart) / 1.4, 0, 1));
          gpa.textContent = (target * k).toFixed(2);
          if (k >= 1) gpaDone = true;
          else busy = true;
        }
      }
      return busy;
    },
  };
}
