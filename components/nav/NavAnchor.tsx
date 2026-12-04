'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentProps, MouseEvent } from 'react';
import { requestJump } from '@/lib/motion/bridge';

type Props = Omit<ComponentProps<typeof Link>, 'href'> & {
  href: string;
  navId: string;
  onJump?: () => void;
};

/**
 * Internal nav link. On the home page the motion engine handles the jump
 * (Work → wheel at p 0.45, long jumps fade instead of replaying every
 * animation) and the active state. Elsewhere it is a normal Next.js link;
 * "Work" stays highlighted on case-study pages.
 */
export function NavAnchor({ href, navId, onJump, onClick, ...rest }: Props) {
  const pathname = usePathname();
  const onCaseStudy = navId === 'work' && pathname.startsWith('/work/');
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    onJump?.();
    if (requestJump(navId)) e.preventDefault();
  };
  return (
    <Link
      href={href}
      // On the home page these are in-page jumps: never prefetch the page you are on.
      prefetch={pathname === '/' ? false : undefined}
      data-nav-link={navId}
      data-active={onCaseStudy ? '' : undefined}
      onClick={handleClick}
      {...rest}
    />
  );
}
