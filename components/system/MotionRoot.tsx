'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { Engine, type MotionModule } from '@/lib/motion/engine';
import { startViewport, getScale } from '@/lib/motion/viewport';
import { createNavModule } from '@/lib/motion/modules/nav';
import { createIntroState } from '@/lib/motion/modules/intro-state';
import { createHeroModule } from '@/lib/motion/modules/hero';
import { createStoryModule } from '@/lib/motion/modules/story';
import { createPanelModule } from '@/lib/motion/modules/panel';
import { createExperienceModule } from '@/lib/motion/modules/experience';
import { createSkillsModule } from '@/lib/motion/modules/skills';
import { createAboutModule } from '@/lib/motion/modules/about';
import { createManifestoModule } from '@/lib/motion/modules/manifesto';
import { createContactModule, createCursorModule } from '@/lib/motion/modules/contact';
import { anyViewVisible, getRenderer } from '@/lib/three-bridge';

declare global {
  interface Window {
    __motionReady?: boolean;
  }
}

// Three.js + React Three Fiber load in their own chunk, after the hero has shown.
const Scene3D = dynamic(() => import('@/components/three/Scene3D'), { ssr: false });

/**
 * Boots the motion engine on the home page. Section modules are plain
 * objects that animate server-rendered markup (no React re-renders inside
 * the loop). Without .motion (reduced motion / failsafe) only the nav runs.
 */
export function MotionRoot() {
  const [scene, setScene] = useState<{ mobile: boolean } | null>(null);

  useEffect(() => {
    startViewport();
    const root = document.documentElement;
    const motion = root.classList.contains('motion');
    const smooth = motion && window.matchMedia('(pointer: fine)').matches;
    window.__motionReady = true;

    const engine = new Engine({ motion, smooth });
    const intro = createIntroState(engine);
    const add = <T extends MotionModule>(m: T | null) => (m ? (engine.add(m) as T) : null);
    add(createNavModule(engine));
    // Above the fold first (hero + story); the rest registers when the browser is idle,
    // so the boot task stays short.
    let idle = 0;
    let timer = 0;
    const whenIdle = (fn: () => void, timeout: number) => {
      if (typeof window.requestIdleCallback === 'function')
        idle = window.requestIdleCallback(fn, { timeout });
      else timer = window.setTimeout(fn, Math.min(timeout, 300));
    };
    if (motion) {
      add(createHeroModule(intro));
      const story = add(createStoryModule(engine, intro));
      if (story) add(createPanelModule(story));
      whenIdle(() => {
        add(createExperienceModule());
        add(createSkillsModule());
        add(createAboutModule());
        add(createManifestoModule());
        add(createContactModule());
        add(createCursorModule());
      }, 1200);
    }

    // One render per frame for the 3D canvas, only while a 3D view is on screen.
    // Three.js itself loads once the visitor starts scrolling into Selected Work
    // (the laptop only appears at story p 0.62), so it never delays the first load.
    let drewLast = false;
    let requested = false;
    const storyEl = document.getElementById('story');
    const loadAt = storyEl ? storyEl.offsetTop + storyEl.offsetHeight * 0.1 : 0;
    const offFrame = engine.onFrame((ctx) => {
      if (motion && !requested && ctx.sy > loadAt) {
        requested = true;
        setScene({ mobile: getScale().mobile });
      }
      const render = getRenderer();
      if (!render) return false;
      const visible = anyViewVisible();
      if (visible || drewLast) render(ctx.now);
      drewLast = visible;
      return visible;
    });
    engine.start();

    return () => {
      window.clearTimeout(timer);
      if (idle) window.cancelIdleCallback(idle);
      offFrame();
      intro.destroy();
      engine.destroy();
    };
  }, []);

  return scene ? <Scene3D mobile={scene.mobile} /> : null;
}
