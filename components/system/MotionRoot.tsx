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
    if (motion) {
      add(createHeroModule(intro));
      const story = add(createStoryModule(engine, intro));
      if (story) add(createPanelModule(story));
      add(createExperienceModule());
      add(createSkillsModule());
      add(createAboutModule());
      add(createManifestoModule());
      add(createContactModule());
      add(createCursorModule());
    }

    // One render per frame for the 3D canvas, only while a 3D view is on screen.
    let drewLast = false;
    const offFrame = engine.onFrame((ctx) => {
      const render = getRenderer();
      if (!render) return false;
      const visible = anyViewVisible();
      if (visible || drewLast) render(ctx.now);
      drewLast = visible;
      return visible;
    });
    engine.start();

    // Load Three.js once the hero is on screen and the browser is idle.
    let idle = 0;
    let timer = 0;
    if (motion) {
      const load = () => setScene({ mobile: getScale().mobile });
      const schedule = () => {
        if (typeof window.requestIdleCallback === 'function') idle = window.requestIdleCallback(load, { timeout: 3000 });
        else timer = window.setTimeout(load, 1200);
      };
      timer = window.setTimeout(schedule, intro.enabled ? 2400 : 600);
    }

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
