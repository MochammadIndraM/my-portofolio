'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, LazyMotion, m } from 'motion/react';
import { CopyIcon } from '@/components/ui/icons';
import { track } from '@/lib/analytics';

const loadFeatures = () => import('@/lib/motion-features').then((mod) => mod.default);

/** Copies the email address and shows an "Email copied" toast for 2s. */
export function CopyEmailButton({ email }: { email: string }) {
  const [shown, setShown] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Fallback for browsers without async clipboard permissions.
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    track('contact_email_copy');
    setShown(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setShown(false), 2000);
  };

  return (
    <LazyMotion features={loadFeatures} strict>
      <button type="button" className="copy-btn btn btn-ghost magnetic" onClick={copy}>
        <CopyIcon width={18} height={18} />
        <span>Copy</span>
        <span className="sr-only"> email address</span>
      </button>
      <div className="toast-region" role="status" aria-live="polite">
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
      </div>
    </LazyMotion>
  );
}
