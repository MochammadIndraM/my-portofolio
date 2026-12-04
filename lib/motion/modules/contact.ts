import { docRect, type FrameCtx, type MotionModule } from '../engine';

/**
 * #contact: the headline's letters fall in once it is 30% visible.
 * Magnetic buttons (desktop, fine pointer): drift toward the pointer by at
 * most 8px and spring back in 300ms (CSS transition with backOut).
 */
export function createContactModule(): MotionModule | null {
  const section = document.getElementById('contact');
  const title = section?.querySelector<HTMLElement>('[data-fall]');
  if (!section || !title) return null;
  let titleTop = 0;
  let titleH = 1;
  let done = false;

  const fine = window.matchMedia('(pointer: fine)').matches;
  const magnets = fine ? Array.from(document.querySelectorAll<HTMLElement>('.magnetic')) : [];
  const onMove = (e: PointerEvent) => {
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const k = 8 / Math.max(r.width / 2, r.height / 2, 1);
    el.style.transition = 'transform 90ms linear, background-color 150ms, border-color 150ms';
    el.style.transform = `translate3d(${Math.max(-8, Math.min(8, dx * k)).toFixed(2)}px,${Math.max(-8, Math.min(8, dy * k)).toFixed(2)}px,0)`;
  };
  const onLeave = (e: PointerEvent) => {
    const el = e.currentTarget as HTMLElement;
    el.style.transition =
      'transform 300ms var(--ease-back), background-color 150ms, border-color 150ms';
    el.style.transform = '';
  };
  magnets.forEach((el) => {
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
  });

  return {
    measure() {
      const r = docRect(title);
      titleTop = r.top;
      titleH = r.height;
    },
    update(ctx: FrameCtx) {
      if (done) return false;
      const visible = Math.min(ctx.sy + ctx.H, titleTop + titleH) - Math.max(ctx.sy, titleTop);
      if (visible >= titleH * 0.3) {
        done = true;
        title.classList.add('is-in');
      }
      return false;
    },
    destroy() {
      magnets.forEach((el) => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
        el.style.transform = '';
      });
    },
  };
}

/**
 * Optional cursor follower (desktop, fine pointer): 8px accent dot that eases
 * after the pointer (lerp 0.2) and grows into a 36px ring over links.
 * The native cursor stays visible.
 */
export function createCursorModule(): MotionModule | null {
  if (!window.matchMedia('(pointer: fine)').matches) return null;
  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  dot.setAttribute('aria-hidden', 'true');
  document.body.appendChild(dot);
  const p = { x: -100, y: -100, tx: -100, ty: -100, on: false, ring: false };
  const onMove = (e: PointerEvent) => {
    p.tx = e.clientX;
    p.ty = e.clientY;
    if (!p.on) {
      p.on = true;
      p.x = p.tx;
      p.y = p.ty;
      dot.classList.add('is-on');
    }
    const ring = !!(e.target as HTMLElement | null)?.closest?.(
      'a, button, summary, [role="button"]',
    );
    if (ring !== p.ring) {
      p.ring = ring;
      dot.classList.toggle('is-ring', ring);
    }
  };
  const onLeave = () => {
    p.on = false;
    dot.classList.remove('is-on');
  };
  window.addEventListener('pointermove', onMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);

  return {
    update(ctx: FrameCtx) {
      if (!p.on) return false;
      const k = 1 - Math.pow(1 - 0.2, ctx.dt / 16.67);
      p.x += (p.tx - p.x) * k;
      p.y += (p.ty - p.y) * k;
      dot.style.transform = `translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,0)`;
      return Math.abs(p.tx - p.x) > 0.1 || Math.abs(p.ty - p.y) > 0.1;
    },
    destroy() {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      dot.remove();
    },
  };
}
