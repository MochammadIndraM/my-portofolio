import { docRect, sectionProgress, type FrameCtx, type MotionModule } from '../engine';
import { clamp, DEG, lerp } from '../math';
import { backOut115 } from '../easing';
import { createStyleWriter, px } from '../style';
import { onRendererReady, viewState } from '@/lib/three-bridge';

interface Item {
  el: HTMLElement;
  left: number;
  top: number;
  w: number;
  h: number;
  pop: boolean;
  object: string | null;
  rest: number;
  revealedAt: number | null;
}

/**
 * #manifesto (600vh, mobile 450vh, pinned): one line slides from x = W·0.06
 * (mobile 0.08) to −(trackWidth − W·0.9). Items appear once when their left
 * edge passes W·0.86 (mobile 0.92), and only after the section is 20% in view.
 * Words: characters fall (CSS). Stickers & 3D objects: 120ms apart, scale
 * 0 → 1 backOut(1.15) in 0.5s, rotate −14° → rest.
 */
export function createManifestoModule(): MotionModule | null {
  const section = document.getElementById('manifesto');
  const stage = section?.querySelector<HTMLElement>('.mf-stage');
  const track = section?.querySelector<HTMLElement>('.mf-track');
  if (!section || !stage || !track) return null;
  const trackEl: HTMLElement = track;
  const set = createStyleWriter();
  const items: Item[] = Array.from(track.querySelectorAll<HTMLElement>(':scope > .mf-item')).map(
    (el) => ({
      el,
      left: 0,
      top: 0,
      w: 0,
      h: 0,
      pop: el.classList.contains('mf-pop') || !!el.querySelector('.mf-pop'),
      object: el.dataset.object ?? null,
      // Inline style only: getComputedStyle would force the (skipped) stage to render.
      rest: parseFloat(el.style.getPropertyValue('--r')) || 0,
      revealedAt: null,
    }),
  );
  const objects = items.filter((it) => it.object);
  let threeReady = false;
  const offReady = onRendererReady(() => (threeReady = true));

  let top = 0;
  let height = 1;
  let trackW = 1;
  let trackTop = 0;
  let mobile = false;
  let lastPop = -1;
  let itemsDirty = true;

  const hideViews = () => objects.forEach((o) => (viewState(`mf-${o.object}`).visible = false));

  return {
    measure(ctx: FrameCtx) {
      mobile = ctx.scale.mobile;
      const r = docRect(section);
      top = r.top;
      height = r.height;
      itemsDirty = true;
    },

    update(ctx: FrameCtx) {
      const { sy, H, W, t } = ctx;
      if (sy + H < top || sy > top + height) {
        hideViews();
        return false;
      }
      // The stage skips rendering while far away (content-visibility), so its
      // contents are measured only once the section is reached.
      if (itemsDirty) {
        itemsDirty = false;
        measureItems();
      }
      return frame(sy, H, W, t);
    },

    destroy() {
      offReady();
      hideViews();
    },
  };

  function measureItems() {
    trackW = trackEl.scrollWidth;
    trackTop = trackEl.offsetTop;
    items.forEach((it) => {
      it.left = it.el.offsetLeft;
      it.top = it.el.offsetTop;
      it.w = it.el.offsetWidth;
      it.h = it.el.offsetHeight;
    });
  }

  function frame(sy: number, H: number, W: number, t: number) {
    const p = sectionProgress(sy, top, height, H);
    const x = lerp(W * (mobile ? 0.08 : 0.06), -(trackW - W * 0.9), p);
    set(trackEl, 'transform', `translate3d(${px(x)},0,0)`);

    // Sticky stage top in the viewport (entering / pinned / leaving).
    const stageTop = sy < top ? top - sy : sy > top + height - H ? top + height - H - sy : 0;
    const inView = sy + H * 0.8 > top;
    const edge = W * (mobile ? 0.92 : 0.86);
    let busy = false;

    for (const it of items) {
      if (it.revealedAt === null && inView && x + it.left < edge) {
        // Pops queue up 120ms apart; words start right away.
        const at = it.pop ? Math.max(t, lastPop + 0.12) : t;
        if (it.pop) lastPop = at;
        it.revealedAt = at;
        it.el.style.setProperty('--delay', `${Math.max(0, at - t).toFixed(3)}s`);
        it.el.classList.add('is-in');
      }
    }

    for (const it of objects) {
      const v = viewState(`mf-${it.object}`);
      const pad = it.w * 0.3;
      const rx = x + it.left - pad;
      const ry = stageTop + trackTop + it.top - pad;
      v.rect.x = rx;
      v.rect.y = ry;
      v.rect.w = it.w + pad * 2;
      v.rect.h = it.h + pad * 2;
      v.clip = null;
      let pop = 0;
      if (it.revealedAt !== null) {
        const u = clamp((t - it.revealedAt) / 0.5, 0, 1);
        pop = backOut115(u);
        if (u < 1) busy = true;
      }
      v.scale = pop;
      v.roll = lerp(-14, it.rest, Math.min(1, pop)) * DEG;
      // Gentle sway (flat objects would turn edge-on with a full spin).
      v.yaw = Math.sin(t * 0.9 + it.left * 0.01) * 0.5;
      v.visible =
        threeReady && pop > 0.001 && rx < W && rx + v.rect.w > 0 && ry < H && ry + v.rect.h > 0;
      if (v.visible) busy = true;
    }
    return busy;
  }
}
