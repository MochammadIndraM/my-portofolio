import Lenis from 'lenis';
import { clamp } from './math';
import { eInOut } from './easing';
import type { Scale } from './scale';
import { getScale, onScale } from './viewport';
import { setScrollLockHandler } from './bridge';

/**
 * The motion engine: one requestAnimationFrame loop for the whole page.
 *
 * Frame flow (PRD "Alur satu frame"):
 *  1. Lenis updates the smoothed scroll value `sy`.
 *  2. Every module computes its own section progress from `sy`.
 *  3. Pure pose functions give each element a target.
 *  4. Inertia moves the displayed pose toward the target.
 *  5. Modules write transform/opacity in one batch — no layout reads in the loop.
 *
 * Layout is only read in `measure()` (on resize / ResizeObserver / fonts ready).
 * The loop stops when nothing moves and the tab is hidden, and restarts on input.
 */

export interface FrameCtx {
  /** rAF timestamp (ms). */
  now: number;
  /** Seconds since the engine started. */
  t: number;
  /** Milliseconds since the previous frame (clamped). */
  dt: number;
  /** Smoothed scroll position. */
  sy: number;
  /** Layout width (clientWidth, excludes the scrollbar). */
  W: number;
  /** Viewport height (100svh). */
  H: number;
  scale: Scale;
  /** false = static layout (reduced motion, no-JS fallback). */
  motion: boolean;
}

export interface MotionModule {
  /** Read layout (cached geometry). Called on start, resize and content resize. */
  measure?(ctx: FrameCtx): void;
  /** Per frame. Return true while still animating (keeps the loop alive). */
  update(ctx: FrameCtx): boolean | void;
  /** Jump displayed state to the target (after a long jump). */
  snap?(ctx: FrameCtx): void;
  destroy?(): void;
}

export interface EngineOptions {
  motion: boolean;
  smooth: boolean;
}

export class Engine {
  readonly motion: boolean;
  lenis: Lenis | null = null;
  sy = 0;
  private modules: MotionModule[] = [];
  private running = false;
  private raf = 0;
  private last = 0;
  private idle = 0;
  private t0 = performance.now();
  private W = 0;
  private scale: Scale;
  private cleanups: (() => void)[] = [];
  private measureQueued = false;
  private veil: HTMLDivElement | null = null;
  private frameHooks = new Set<(ctx: FrameCtx) => boolean | void>();
  private destroyed = false;

  constructor(private opts: EngineOptions) {
    this.motion = opts.motion;
    this.scale = getScale();
    this.W = document.documentElement.clientWidth;
    this.sy = window.scrollY;
  }

  start() {
    if (this.opts.smooth) {
      this.lenis = new Lenis({
        autoRaf: false,
        lerp: 0.06,
        wheelMultiplier: 0.75,
        smoothWheel: true,
        syncTouch: false,
        anchors: false,
        // PRD: line-mode wheel deltas ×32 (Lenis already applied its 100/6 factor).
        virtualScroll: (data) => {
          const ev = data.event as WheelEvent;
          if (ev.type === 'wheel' && ev.deltaMode === 1) {
            data.deltaY *= 32 / (100 / 6);
            data.deltaX *= 32 / (100 / 6);
          }
          return true;
        },
      });
      setScrollLockHandler((locked) => {
        if (locked) this.lenis?.stop();
        else this.lenis?.start();
        document.documentElement.style.overflow = locked ? 'hidden' : '';
      });
    }

    const kick = () => this.kick();
    const opts: AddEventListenerOptions = { passive: true };
    for (const type of ['scroll', 'wheel', 'touchstart', 'touchmove', 'keydown', 'pointermove']) {
      window.addEventListener(type, kick, opts);
      this.cleanups.push(() => window.removeEventListener(type, kick));
    }
    const onVisibility = () => {
      if (document.hidden) this.stop();
      else this.kick();
    };
    document.addEventListener('visibilitychange', onVisibility);
    this.cleanups.push(() => document.removeEventListener('visibilitychange', onVisibility));

    this.cleanups.push(
      onScale((s) => {
        this.scale = s;
        this.queueMeasure();
      }),
    );
    // The first ResizeObserver callback only reports the initial size (start() already measures).
    let initial = true;
    const ro = new ResizeObserver(() => {
      if (initial) {
        initial = false;
        return;
      }
      this.queueMeasure();
    });
    const main = document.getElementById('main');
    if (main) ro.observe(main);
    this.cleanups.push(() => ro.disconnect());
    document.fonts?.ready.then(() => this.queueMeasure());

    this.measureAll();
    this.kick();
  }

  add(module: MotionModule) {
    this.modules.push(module);
    module.measure?.(this.ctx(performance.now(), 0));
    this.kick();
    return module;
  }

  /** Extra per-frame work (e.g. the WebGL renderer). Return true to keep running. */
  onFrame(fn: (ctx: FrameCtx) => boolean | void) {
    this.frameHooks.add(fn);
    this.kick();
    return () => this.frameHooks.delete(fn);
  }

  kick() {
    if (this.running || this.destroyed || document.hidden) return;
    this.running = true;
    this.idle = 0;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  private stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  queueMeasure() {
    if (this.measureQueued) return;
    this.measureQueued = true;
    requestAnimationFrame(() => {
      this.measureQueued = false;
      this.measureAll();
      this.kick();
    });
  }

  private measureAll() {
    this.W = document.documentElement.clientWidth;
    this.lenis?.resize();
    const ctx = this.ctx(performance.now(), 0);
    for (const m of this.modules) m.measure?.(ctx);
  }

  private ctx(now: number, dt: number): FrameCtx {
    return {
      now,
      t: (now - this.t0) / 1000,
      dt,
      sy: this.sy,
      W: this.W,
      H: this.scale.H,
      scale: this.scale,
      motion: this.motion,
    };
  }

  private frame = (now: number) => {
    if (!this.running) return;
    const dt = clamp(now - this.last, 0, 64);
    this.last = now;
    if (this.lenis) this.lenis.raf(now);
    const sy = this.lenis ? this.lenis.animatedScroll : window.scrollY;
    let busy = Math.abs(sy - this.sy) > 0.05 || !!this.lenis?.isScrolling;
    this.sy = sy;
    const ctx = this.ctx(now, dt);
    for (const m of this.modules) if (m.update(ctx)) busy = true;
    for (const fn of this.frameHooks) if (fn(ctx)) busy = true;
    this.idle = busy ? 0 : this.idle + 1;
    if (this.idle > 24) {
      this.running = false;
      return;
    }
    this.raf = requestAnimationFrame(this.frame);
  };

  get maxScroll() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  /**
   * Scrolls to y. Jumps further than 3 screens fade out/in (200ms) instead of
   * replaying every animation on the way.
   */
  jumpTo(y: number, veilColor = 'var(--color-bg)', onDone?: () => void) {
    const target = clamp(Math.round(y), 0, this.maxScroll);
    const H = this.scale.H;
    const far = Math.abs(target - this.sy) > 3 * H;
    if (!this.motion) {
      window.scrollTo({ top: target, behavior: 'auto' });
      onDone?.();
      return;
    }
    if (!far) {
      if (this.lenis) {
        this.lenis.scrollTo(target, {
          duration: 1.1,
          easing: eInOut,
          onComplete: () => onDone?.(),
        });
      } else {
        window.scrollTo({ top: target, behavior: 'smooth' });
        onDone?.();
      }
      this.kick();
      return;
    }
    const veil = this.getVeil();
    veil.style.background = veilColor;
    veil.style.transition = 'opacity 120ms cubic-bezier(.33,1,.68,1)';
    veil.style.opacity = '1';
    window.setTimeout(() => {
      if (this.lenis) this.lenis.scrollTo(target, { immediate: true, force: true });
      else window.scrollTo({ top: target, behavior: 'auto' });
      this.sy = target;
      const ctx = this.ctx(performance.now(), 16.67);
      for (const m of this.modules) {
        m.update(ctx);
        m.snap?.(ctx);
        m.update(ctx);
      }
      veil.style.transition = 'opacity 200ms cubic-bezier(.33,1,.68,1)';
      veil.style.opacity = '0';
      this.kick();
      onDone?.();
    }, 130);
  }

  private getVeil() {
    if (!this.veil) {
      this.veil = document.createElement('div');
      this.veil.setAttribute('aria-hidden', 'true');
      this.veil.style.cssText =
        'position:fixed;inset:0;z-index:45;pointer-events:none;opacity:0;background:var(--color-bg)';
      document.body.appendChild(this.veil);
    }
    return this.veil;
  }

  destroy() {
    this.destroyed = true;
    this.stop();
    for (const c of this.cleanups) c();
    for (const m of this.modules) m.destroy?.();
    this.modules = [];
    this.frameHooks.clear();
    this.lenis?.destroy();
    this.lenis = null;
    setScrollLockHandler(null);
    this.veil?.remove();
  }
}

/** Document-relative geometry of an element (layout read — call from measure()). */
export function docRect(el: Element) {
  const r = el.getBoundingClientRect();
  return { top: r.top + window.scrollY, height: r.height, left: r.left, width: r.width };
}

/** Section progress p = clamp((sy − top) / (height − H), 0, 1). */
export const sectionProgress = (sy: number, top: number, height: number, H: number) =>
  clamp((sy - top) / Math.max(1, height - H), 0, 1);
