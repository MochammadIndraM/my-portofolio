'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { ComponentProps } from 'react';

/**
 * Project card link. No viewport prefetch (12 cards would prefetch 4 routes
 * during the first load); it prefetches on intent (hover / focus) instead, so
 * the case-study page is ready for the shared-element transition.
 */
export function CardLink({
  href,
  ...rest
}: Omit<ComponentProps<typeof Link>, 'href' | 'prefetch'> & { href: string }) {
  const router = useRouter();
  const warm = () => router.prefetch(href);
  return <Link href={href} prefetch={false} onPointerEnter={warm} onFocus={warm} {...rest} />;
}
