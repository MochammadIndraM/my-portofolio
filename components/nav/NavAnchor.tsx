'use client';

import Link from 'next/link';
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
 * animation). Elsewhere it is a normal Next.js link.
 */
export function NavAnchor({ href, navId, onJump, onClick, ...rest }: Props) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    onJump?.();
    if (requestJump(navId)) e.preventDefault();
  };
  return <Link href={href} data-nav-link={navId} onClick={handleClick} {...rest} />;
}
