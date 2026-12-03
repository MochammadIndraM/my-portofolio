'use client';

import { useEffect } from 'react';
import { Engine } from '@/lib/motion/engine';
import { startViewport } from '@/lib/motion/viewport';
import { createNavModule } from '@/lib/motion/modules/nav';

declare global {
  interface Window {
    __motionReady?: boolean;
  }
}

/**
 * Boots the motion engine on the home page. Section modules are added as
 * plain objects that animate server-rendered markup (no React re-renders
 * inside the loop).
 */
export function MotionRoot() {
  useEffect(() => {
    startViewport();
    const root = document.documentElement;
    const motion = root.classList.contains('motion');
    const smooth = motion && window.matchMedia('(pointer: fine)').matches;
    window.__motionReady = true;

    const engine = new Engine({ motion, smooth });
    engine.add(createNavModule(engine));
    engine.start();

    return () => engine.destroy();
  }, []);

  return null;
}
