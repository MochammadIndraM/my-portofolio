'use client';

import { AnimatePresence, LazyMotion, m } from 'motion/react';

const loadFeatures = () => import('@/lib/motion-features').then((mod) => mod.default);

/** "Email copied" toast (Motion). Loaded on the first copy, so Motion stays out of the initial bundle. */
export default function EmailToast({ shown }: { shown: boolean }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <AnimatePresence>
        {shown && (
          <m.div
            className="toast"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.15 } }}
            transition={{ type: 'spring', stiffness: 520, damping: 34 }}
          >
            Email copied
          </m.div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
