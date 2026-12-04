'use client';

import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { track as vercelTrack } from '@vercel/analytics';
import { setAnalyticsSender, track, type AnalyticsEvent } from '@/lib/analytics';

/** Vercel scripts only exist on Vercel deployments; locally events are no-ops. */
const onVercel = Boolean(process.env.NEXT_PUBLIC_VERCEL_ENV);

/**
 * Analytics for the PRD metrics (contact_*, cta_download_cv, case_study_open,
 * section_view, intro_skipped). Links opt in with data-track="<event>".
 */
export function AnalyticsProvider() {
  useEffect(() => {
    setAnalyticsSender((event, props) => {
      if (onVercel) vercelTrack(event, props ?? undefined);
      else if (process.env.NODE_ENV === 'development')
        console.info('[analytics]', event, props ?? '');
    });
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-track]');
      if (el?.dataset.track) track(el.dataset.track as AnalyticsEvent);
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  if (!onVercel) return null;
  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
