import type { CSSProperties } from 'react';
import { navLinks, profile } from '@/content/profile';
import { Logo } from '@/components/brand/Logo';
import { ArrowDownIcon } from '@/components/ui/icons';
import { NavAnchor } from './NavAnchor';
import { MobileMenu } from './MobileMenu';

/** Fixed site nav (z 50). Theme/active state are set by the motion engine via data attributes. */
export function SiteNav() {
  return (
    <header className="site-nav" id="site-nav" data-nav-theme="light">
      <div className="nav-bar">
        <NavAnchor
          href="/#top"
          navId="home"
          className="nav-logo"
          aria-label="Indra Maulidana — home"
        >
          <Logo />
        </NavAnchor>

        <nav aria-label="Main" className="nav-links">
          <ul>
            {navLinks.map((l, i) => (
              <li key={l.id} style={{ '--i': i } as CSSProperties}>
                <NavAnchor href={l.href} navId={l.id} className="nav-link">
                  {l.label}
                </NavAnchor>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <a
            href={profile.cvPath}
            download={profile.cvFileName}
            className="nav-cv"
            data-track="cta_download_cv"
          >
            Download CV
            <ArrowDownIcon />
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
