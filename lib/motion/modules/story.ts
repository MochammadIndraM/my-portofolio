import { docRect, sectionProgress, type Engine, type FrameCtx, type MotionModule } from '../engine';
import { clamp, damp, mod, progress } from '../math';
import { backOut115 } from '../easing';
import {
  activeCard,
  lerpPose,
  riseStartPose,
  spinRotation,
  storyTarget,
  STORY,
  type Pose,
  type StageDims,
} from '../poses';
import { CARD_RISE, RISE_DURATION } from '../intro';
import { createStyleWriter, num, px } from '../style';
import type { IntroState } from './intro-state';

export const RETURN_KEY = 'pf:returnCard';

export interface StoryModule extends MotionModule {
  /** Story progress p (0..1). */
  readonly p: number;
  /** True once the wheel has finished and every card is within 3px / 1° of its target. */
  readonly settled: boolean;
}

/**
 * #story stage. Cards: fan → scatter (0.004–0.085) → stack (0.21–0.31) →
 * wheel (0.31–0.41, eGlide) → three-slot spin (0.41–0.57) → hold.
 * Displayed poses ease to their target with k = 1 − (1 − w)^(dt/16.67),
 * w = 0.055 + (i mod 4) × 0.008, so the cards arrive one by one.
 */
export function createStoryModule(engine: Engine, intro: IntroState): StoryModule | null {
  const story = document.getElementById('story');
  const stage = story?.querySelector<HTMLElement>('.story-stage');
  if (!story || !stage) return null;
  const items = Array.from(stage.querySelectorAll<HTMLElement>('.card-item'));
  const links = items.map((li) => li.querySelector<HTMLAnchorElement>('a.card')!);
  const processEl = stage.querySelector<HTMLElement>('.process');
  const caption = stage.querySelector<HTMLElement>('.wheel-caption');
  const capInner = caption?.querySelector<HTMLElement>('.wc-inner');
  const capName = caption?.querySelector<HTMLElement>('.wc-name');
  const capMeta = caption?.querySelector<HTMLElement>('.wc-meta');
  const cta = stage.querySelector<HTMLElement>('.wheel-cta');
  const set = createStyleWriter();

  const disp: Pose[] = [];
  let dims: StageDims = { W: 1, H: 1, cw: 1, mobile: false };
  let top = 0;
  let height = 1;
  let H = 1;
  let ready = false;
  let active = false;
  let p = 0;
  let kb = 0;
  let settled = false;
  let wordsIn = false;
  let captionIdx = 6;
  let tabIdx = -1;
  let lastStopRot = 0;
  let ctaOn = false;

  links.forEach((a) => a.style.removeProperty('view-transition-name'));

  const yAt = (pp: number) => top + pp * (height - H);

  const write = (i: number, q: Pose) => {
    const el = items[i];
    set(
      el,
      'transform',
      `translate3d(${px(q[0])},${px(q[1])},0) rotate(${num(q[2], 3)}deg) scale(${num(q[3], 4)})`,
    );
    set(el, 'opacity', num(q[4]));
    set(el, 'visibility', q[4] < 0.01 ? 'hidden' : '');
  };

  const targetOf = (i: number) => storyTarget(i, p, kb, dims);

  const snap = () => {
    items.forEach((_, i) => {
      disp[i] = targetOf(i);
      write(i, disp[i]);
    });
  };
  intro.onSkip(snap);

  /** Index of the card at the top of the wheel at the last completed stop. */
  const stopActive = () => activeCard((p >= STORY.spin[0] ? spinRotation(p).stop : 0) + kb);

  const setTabIndex = (idx: number) => {
    if (idx === tabIdx) return;
    tabIdx = idx;
    links.forEach((a, i) => a.setAttribute('tabindex', i === idx ? '0' : '-1'));
  };

  const swapCaption = (idx: number, dir: number) => {
    if (!capInner || !capName || !capMeta) return;
    const a = links[idx];
    const easing = 'cubic-bezier(.33,1,.68,1)';
    const out = capInner.animate(
      [
        { opacity: 1, transform: 'translateX(0)' },
        { opacity: 0, transform: `translateX(${-8 * dir}px)` },
      ],
      { duration: 150, easing, fill: 'forwards' },
    );
    out.onfinish = () => {
      capName.textContent = a.dataset.name ?? '';
      capMeta.textContent = a.dataset.meta ?? '';
      capInner.animate(
        [
          { opacity: 0, transform: `translateX(${8 * dir}px)` },
          { opacity: 1, transform: 'translateX(0)' },
        ],
        { duration: 200, easing, fill: 'forwards' },
      );
    };
  };

  // ── Keyboard: ←/→ turn the wheel, Enter opens the case study (native link). ──
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    kb += e.key === 'ArrowRight' ? -1 : 1;
    if (p < 0.36 || p > STORY.hold) {
      engine.jumpTo(yAt(0.57));
      p = 0.57;
    }
    const idx = stopActive();
    setTabIndex(idx);
    links[idx].focus({ preventScroll: true });
    engine.kick();
  };
  const onFocusIn = (e: FocusEvent) => {
    const target = e.target as HTMLElement;
    const card = target.closest<HTMLAnchorElement>('a.card');
    if (card && (p < 0.36 || p > STORY.hold)) {
      // Bring the wheel into view with the focused card on top (rest rotation −3).
      kb = mod(9 - Number(card.dataset.card) + 6, 12) - 6;
      p = 0.57;
      engine.jumpTo(yAt(0.57));
    } else if (target.closest('.process') && p < STORY.block[1]) engine.jumpTo(yAt(0.1));
  };
  // Shared-element transition: only the clicked card carries the name.
  const onClickCapture = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a.card');
    if (!a) return;
    links.forEach((l) => l.style.removeProperty('view-transition-name'));
    if ('startViewTransition' in document) a.style.setProperty('view-transition-name', 'case-hero');
    try {
      sessionStorage.setItem(RETURN_KEY, a.dataset.card ?? '');
    } catch {}
  };
  links.forEach((a) => a.addEventListener('keydown', onKeyDown));
  stage.addEventListener('focusin', onFocusIn);
  stage.addEventListener('click', onClickCapture, true);

  // "← Back to work": return to the wheel with that card at the top.
  const restoreFromCaseStudy = () => {
    let saved: string | null = null;
    try {
      saved = sessionStorage.getItem(RETURN_KEY);
      sessionStorage.removeItem(RETURN_KEY);
    } catch {}
    if (saved === null || saved === '' || window.location.hash !== '#work') return;
    const card = Number(saved);
    // At p = 0.57 the wheel rests at rot −3 (card 9 on top): offset so `card` is on top.
    kb = mod(9 - card + 6, 12) - 6;
    window.setTimeout(() => {
      engine.jumpTo(yAt(0.57));
      p = 0.57;
      snap();
    }, 0);
  };

  return {
    get p() {
      return p;
    },
    get settled() {
      return settled;
    },

    measure(ctx: FrameCtx) {
      const r = docRect(story);
      top = r.top;
      height = r.height;
      H = ctx.H;
      dims = { W: stage.clientWidth, H: ctx.H, cw: ctx.scale.cw, mobile: ctx.scale.mobile };
      if (!ready) {
        ready = true;
        p = sectionProgress(ctx.sy, top, height, H);
        items.forEach((_, i) => {
          const target = targetOf(i);
          disp[i] =
            intro.enabled && CARD_RISE[i] !== undefined ? riseStartPose(target, dims) : target;
          write(i, disp[i]);
        });
        setTabIndex(stopActive());
        restoreFromCaseStudy();
      }
    },

    update(ctx: FrameCtx) {
      H = ctx.H;
      p = sectionProgress(ctx.sy, top, height, H);
      const onScreen = ctx.sy < top + height && ctx.sy + H > top;
      if (onScreen !== active) {
        active = onScreen;
        stage.classList.toggle('is-active', active);
      }
      if (!onScreen && ready && settled) return false;

      // Cards.
      const t = intro.time(ctx);
      let busy = false;
      let allSettled = true;
      for (let i = 0; i < items.length; i++) {
        const target = targetOf(i);
        const riseAt = CARD_RISE[i];
        if (t !== Infinity && riseAt !== undefined && t < riseAt + RISE_DURATION) {
          const u = clamp((t - riseAt) / RISE_DURATION, 0, 1);
          disp[i] = lerpPose(riseStartPose(target, dims), target, backOut115(u));
          busy = true;
          allSettled = false;
        } else {
          const d = disp[i];
          // A card that wraps round the hidden bottom of the wheel jumps instead of sweeping across.
          if (Math.abs(target[0] - d[0]) > dims.W * 0.5 && (target[4] === 0 || d[4] < 0.05)) {
            disp[i] = [...target];
          } else {
            const k = damp(0.055 + (i % 4) * 0.008, ctx.dt);
            for (let c = 0; c < 5; c++) {
              const delta = target[c] - d[c];
              if (Math.abs(delta) > (c < 2 ? 0.05 : 0.0005)) d[c] += delta * k;
              else d[c] = target[c];
            }
          }
          const dd = disp[i];
          if (
            Math.abs(target[0] - dd[0]) > 3 ||
            Math.abs(target[1] - dd[1]) > 3 ||
            Math.abs(target[2] - dd[2]) > 1
          ) {
            allSettled = false;
          }
          if (dd.some((v, c) => v !== target[c])) busy = true;
        }
        write(i, disp[i]);
      }
      settled = allSettled && p >= STORY.spin[1];

      // Process block: opacity follows p 0.05 → 0.075; words reveal once past 0.078.
      if (processEl) {
        set(processEl, 'opacity', num(progress(STORY.block[0], STORY.block[1], p)));
        set(processEl, 'pointer-events', p >= STORY.block[1] ? 'auto' : 'none');
        if (p > STORY.words && !wordsIn) {
          wordsIn = true;
          processEl.classList.add('is-in');
        } else if (p < STORY.block[0] && wordsIn) {
          wordsIn = false;
          processEl.classList.remove('is-in');
        }
      }

      // Caption of the active card (changes at every stop).
      const spin = spinRotation(p);
      const stopRot = (p >= STORY.spin[0] ? spin.stop : 0) + kb;
      const idx = activeCard(stopRot);
      if (caption) set(caption, 'opacity', num(progress(0.35, 0.4, p)));
      if (idx !== captionIdx) {
        const dir = stopRot < lastStopRot ? 1 : -1;
        captionIdx = idx;
        swapCaption(idx, dir);
        setTabIndex(idx);
      }
      lastStopRot = stopRot;

      // "View case study →" while the wheel rests.
      const rest = p >= STORY.spin[1] - 0.001 && allSettled;
      if (cta && rest !== ctaOn) {
        ctaOn = rest;
        cta.classList.toggle('is-on', rest);
      }
      return busy;
    },

    snap,

    destroy() {
      links.forEach((a) => a.removeEventListener('keydown', onKeyDown));
      stage.removeEventListener('focusin', onFocusIn);
      stage.removeEventListener('click', onClickCapture, true);
    },
  };
}
