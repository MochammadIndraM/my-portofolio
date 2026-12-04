'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { CopyIcon } from '@/components/ui/icons';
import { track } from '@/lib/analytics';

const EmailToast = dynamic(() => import('./EmailToast'), { ssr: false });

/** Copies the email address and shows an "Email copied" toast for 2s. */
export function CopyEmailButton({ email }: { email: string }) {
  const [used, setUsed] = useState(false);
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
    setUsed(true);
    setShown(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setShown(false), 2000);
  };

  return (
    <>
      <button type="button" className="copy-btn btn btn-ghost magnetic" onClick={copy}>
        <CopyIcon width={18} height={18} />
        <span>Copy</span>
        <span className="sr-only"> email address</span>
      </button>
      <div className="toast-region" role="status" aria-live="polite">
        {used && <EmailToast shown={shown} />}
      </div>
    </>
  );
}
