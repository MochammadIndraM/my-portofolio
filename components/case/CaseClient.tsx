'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { ArrowLeftIcon } from '@/components/ui/icons';
import { track } from '@/lib/analytics';

/** "← Back to work": the home page restores the wheel with the opened card on top. */
export function BackToWork({ className }: { className?: string }) {
  return (
    <Link href="/#work" className={className ?? 'case-back'}>
      <ArrowLeftIcon width={16} height={16} />
      Back to work
    </Link>
  );
}

/** Fires case_study_open once per visit of a case-study page (clicks and direct visits). */
export function TrackCaseStudy({ slug }: { slug: string }) {
  useEffect(() => {
    track('case_study_open', { slug });
  }, [slug]);
  return null;
}
