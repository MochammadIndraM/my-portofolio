'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { navLinks, profile } from '@/content/profile';
import { setScrollLocked } from '@/lib/motion/bridge';
import { CloseIcon, MenuIcon } from '@/components/ui/icons';
import { NavAnchor } from './NavAnchor';

/**
 * Full-screen mobile menu (< 820px). Built on <details> so it also opens
 * without JavaScript; links rise in 60ms apart (CSS, see nav.css).
 */
export function MobileMenu() {
  const ref = useRef<HTMLDetailsElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    setScrollLocked(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && ref.current) {
        ref.current.open = false;
        ref.current.querySelector('summary')?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 820 && ref.current) ref.current.open = false;
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      setScrollLocked(false);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const close = () => {
    if (ref.current) ref.current.open = false;
  };

  return (
    <details ref={ref} className="menu" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary className="menu-summary" aria-label={open ? 'Close menu' : 'Open menu'}>
        <MenuIcon className="icon-open" width={24} height={24} />
        <CloseIcon className="icon-close" width={24} height={24} />
      </summary>
      <div className="menu-panel" data-lenis-prevent>
        <nav aria-label="Mobile">
          <ul className="menu-list">
            {navLinks.map((l, i) => (
              <li key={l.id} className="menu-item" style={{ '--i': i } as CSSProperties}>
                <NavAnchor href={l.href} navId={l.id} className="menu-link" onJump={close}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  {l.label}
                </NavAnchor>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-foot menu-item" style={{ '--i': navLinks.length } as CSSProperties}>
          <a href={`mailto:${profile.email}`} data-track="contact_email" className="link-sweep">
            Email
          </a>
          <a
            href={profile.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-track="contact_whatsapp"
            className="link-sweep"
          >
            WhatsApp
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-track="contact_linkedin"
            className="link-sweep"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </details>
  );
}
