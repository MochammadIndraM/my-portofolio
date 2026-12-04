import { docRect, sectionProgress, type Engine, type FrameCtx, type MotionModule } from '../engine';
import { setJumpHandler } from '../bridge';
import { track } from '@/lib/analytics';

type SectionId = 'story' | 'experience' | 'skills' | 'about' | 'manifesto' | 'contact';
const IDS: SectionId[] = ['story', 'experience', 'skills', 'about', 'manifesto', 'contact'];

/**
 * Nav behaviour:
 *  - dark theme at story p > 0.985, Experience, Skills until s = 0.08, Manifesto, Contact
 *  - active link follows the section in the middle of the viewport
 *  - anchor jumps: Work → story p 0.45 (wheel visible), others → section top
 *  - section_view analytics, once per section
 */
export function createNavModule(engine: Engine): MotionModule {
  const nav = document.getElementById('site-nav');
  const footer = document.querySelector('.site-footer');
  const els = Object.fromEntries(IDS.map((id) => [id, document.getElementById(id)])) as Record<
    SectionId,
    HTMLElement | null
  >;
  const geom: Partial<Record<SectionId | 'footer', { top: number; height: number }>> = {};
  let theme = '';
  let active = '';
  let H = window.innerHeight;
  const seen = new Set<string>();

  const setActive = (id: string) => {
    if (id === active) return;
    active = id;
    document.querySelectorAll<HTMLElement>('[data-nav-link]').forEach((a) => {
      if (a.dataset.navLink === id) a.setAttribute('data-active', '');
      else a.removeAttribute('data-active');
    });
  };

  const storyP = (sy: number) => {
    const g = geom.story;
    return g ? sectionProgress(sy, g.top, g.height, H) : 0;
  };

  const ORDER: (SectionId | 'footer')[] = [...IDS, 'footer'];
  const inSection = (y: number): SectionId | 'footer' | null => {
    let found: SectionId | 'footer' | null = null;
    for (const id of ORDER) {
      const g = geom[id];
      if (g && y >= g.top) found = id;
    }
    return found;
  };

  const targetFor = (
    id: string,
  ): { y: number; color: string; focus: HTMLElement | null } | null => {
    const color = (sec: SectionId) =>
      sec === 'story' || sec === 'about' || (sec === 'skills' && !engine.motion)
        ? 'var(--color-bg)'
        : 'var(--color-dark)';
    if (id === 'home')
      return { y: 0, color: color('story'), focus: document.getElementById('top') };
    if (id === 'work') {
      const g = geom.story;
      if (!g) return null;
      const anchor = document.getElementById('work');
      // Motion: wheel visible at p = 0.45. Static layout: top of the Selected Work block.
      const y = engine.motion
        ? g.top + 0.45 * (g.height - H)
        : anchor
          ? docRect(anchor).top
          : g.top;
      return { y, color: color('story'), focus: document.querySelector<HTMLElement>('.work') };
    }
    const sec = id as SectionId;
    const g = geom[sec];
    if (!g) return null;
    return { y: g.top, color: color(sec), focus: els[sec] };
  };

  setJumpHandler((id) => {
    const target = targetFor(id);
    if (!target) return false;
    engine.jumpTo(target.y, target.color, () => {
      const f = target.focus;
      if (f) {
        if (!f.hasAttribute('tabindex')) f.setAttribute('tabindex', '-1');
        f.focus({ preventScroll: true });
      }
    });
    const hash = id === 'home' ? window.location.pathname : `#${id}`;
    window.history.replaceState(window.history.state, '', hash);
    return true;
  });

  const onClick = (e: MouseEvent) => {
    const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-jump]');
    if (!el || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const target = targetFor(el.dataset.jump!);
    if (!target) return;
    e.preventDefault();
    engine.jumpTo(target.y, target.color);
  };
  document.addEventListener('click', onClick);

  return {
    measure(ctx: FrameCtx) {
      H = ctx.H;
      for (const id of IDS) {
        const el = els[id];
        if (el) geom[id] = docRect(el);
      }
      if (footer) geom.footer = docRect(footer);
    },
    update(ctx: FrameCtx) {
      H = ctx.H;
      const probe = ctx.sy + ctx.scale.navH * 0.5;
      const under = inSection(probe);
      let dark = false;
      if (under === 'story') dark = ctx.motion && storyP(ctx.sy) > 0.985;
      else if (under === 'skills') {
        const g = geom.skills!;
        dark = ctx.motion && sectionProgress(ctx.sy, g.top, g.height, H) < 0.08;
      } else
        dark =
          under === 'experience' ||
          under === 'manifesto' ||
          under === 'contact' ||
          under === 'footer';
      const nextTheme = dark ? 'dark' : 'light';
      if (nextTheme !== theme && nav) {
        theme = nextTheme;
        nav.dataset.navTheme = theme;
      }

      const center = inSection(ctx.sy + H * 0.5);
      let id = '';
      if (center === 'story') {
        const p = storyP(ctx.sy);
        id = !ctx.motion
          ? ctx.sy < H * 0.5
            ? 'home'
            : 'work'
          : p < 0.05
            ? 'home'
            : p < 0.86
              ? 'work'
              : 'experience';
      } else if (center === 'experience' || center === 'skills' || center === 'about') id = center;
      else if (center === 'contact' || center === 'footer') id = 'contact';
      setActive(id);

      const view = center === 'story' ? (id === 'home' ? 'hero' : 'work') : center;
      if (view && !seen.has(view)) {
        seen.add(view);
        track('section_view', { section: view });
      }
      return false;
    },
    destroy() {
      setJumpHandler(null);
      document.removeEventListener('click', onClick);
      if (nav) nav.dataset.navTheme = 'light';
      setActive('');
    },
  };
}
