'use client';

import { useEffect } from 'react';
import { Engine, type MotionModule } from '@/lib/motion/engine';
import { startViewport } from '@/lib/motion/viewport';
import { createNavModule } from '@/lib/motion/modules/nav';
import { createIntroState } from '@/lib/motion/modules/intro-state';
import { createHeroModule } from '@/lib/motion/modules/hero';
import { createStoryModule } from '@/lib/motion/modules/story';

declare global {
  interface Window {
    __motionReady?: boolean;
  }
}

/**
 * Boots the motion engine on the home page. Section modules are plain
 * objects that animate server-rendered markup (no React re-renders inside
 * the loop). Without .motion (reduced motion / failsafe) only the nav runs.
 */
export function MotionRoot() {
  useEffect(() => {
    startViewport();
    const root = document.documentElement;
    const motion = root.classList.contains('motion');
    const smooth = motion && window.matchMedia('(pointer: fine)').matches;
    window.__motionReady = true;

    const engine = new Engine({ motion, smooth });
    const intro = createIntroState(engine);
    const add = (m: MotionModule | null) => m && engine.add(m);
    add(createNavModule(engine));
    if (motion) {
      add(createHeroModule(intro));
      add(createStoryModule(engine, intro));
    }
    engine.start();

    return () => {
      intro.destroy();
      engine.destroy();
    };
  }, []);

  return null;
}
