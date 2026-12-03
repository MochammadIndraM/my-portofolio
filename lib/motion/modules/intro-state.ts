import type { Engine, FrameCtx } from '../engine';
import { INTRO_END } from '../intro';
import { track } from '@/lib/analytics';

declare global {
  interface Window {
    /** QA hook: freeze the intro clock at a given second (set via Playwright). */
    __INTRO_FREEZE__?: number;
  }
}

/** Survives client-side navigation: the intro plays once per page load. */
let played = false;

export interface IntroState {
  readonly enabled: boolean;
  readonly done: boolean;
  /** Seconds since the intro started, or Infinity once finished/skipped. */
  time(ctx: FrameCtx): number;
  skip(): void;
  onSkip(fn: () => void): void;
  destroy(): void;
}

/**
 * Shared intro clock. Any scroll, click or key press during the intro jumps
 * straight to the end state (recruiters are never forced to wait 5 seconds).
 */
export function createIntroState(engine: Engine): IntroState {
  const root = document.documentElement;
  const enabled =
    engine.motion && root.classList.contains('intro') && !played && window.scrollY < 2;
  if (!enabled) root.classList.remove('intro');

  let start = -1;
  let done = !enabled;
  const skipFns: (() => void)[] = [];
  const types = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;

  const finish = () => {
    if (done) return;
    done = true;
    played = true;
    root.classList.remove('intro');
    removeListeners();
  };
  const skip = () => {
    if (done) return;
    finish();
    track('intro_skipped');
    skipFns.forEach((fn) => fn());
    engine.kick();
  };
  const onScroll = () => {
    if (window.scrollY > 2) skip();
  };
  const removeListeners = () => {
    types.forEach((t) => window.removeEventListener(t, skip));
    window.removeEventListener('scroll', onScroll);
  };
  if (enabled) {
    types.forEach((t) => window.addEventListener(t, skip, { passive: true }));
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  return {
    enabled,
    get done() {
      return done;
    },
    time(ctx) {
      if (done) return Infinity;
      const freeze = window.__INTRO_FREEZE__;
      if (typeof freeze === 'number') return freeze;
      if (start < 0) start = ctx.t;
      const t = ctx.t - start;
      if (t >= INTRO_END) {
        finish();
        return Infinity;
      }
      return t;
    },
    skip,
    onSkip(fn) {
      skipFns.push(fn);
    },
    destroy() {
      removeListeners();
      if (!done) {
        done = true;
        played = true;
        root.classList.remove('intro');
      }
    },
  };
}
