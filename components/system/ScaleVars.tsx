'use client';

import { useEffect } from 'react';
import { startViewport } from '@/lib/motion/viewport';

/** Computes the PRD scale variables in JS and writes them to :root (load + resize). */
export function ScaleVars() {
  useEffect(() => {
    startViewport();
  }, []);
  return null;
}
