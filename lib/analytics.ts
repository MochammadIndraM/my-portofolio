/**
 * Analytics events from the PRD. Thin wrapper so call sites do not depend on
 * the provider (Vercel Analytics today; Plausible would only change this file).
 */
export type AnalyticsEvent =
  | 'cta_download_cv'
  | 'contact_email'
  | 'contact_email_copy'
  | 'contact_whatsapp'
  | 'contact_linkedin'
  | 'case_study_open'
  | 'section_view'
  | 'intro_skipped';

type Props = Record<string, string | number | boolean | null>;

let sender: ((event: AnalyticsEvent, props?: Props) => void) | null = null;
const queue: [AnalyticsEvent, Props | undefined][] = [];

/** Registered by the analytics island once the provider script is ready. */
export function setAnalyticsSender(fn: (event: AnalyticsEvent, props?: Props) => void) {
  sender = fn;
  while (queue.length) {
    const [e, p] = queue.shift()!;
    fn(e, p);
  }
}

export function track(event: AnalyticsEvent, props?: Props) {
  if (sender) sender(event, props);
  else if (queue.length < 50) queue.push([event, props]);
}
