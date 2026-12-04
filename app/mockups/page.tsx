import type { Metadata } from 'next';
import { Mockup } from '@/components/mockups/Mockup';
import type { ScreenId } from '@/content/projects';

export const metadata: Metadata = {
  title: 'Mockups',
  robots: { index: false, follow: false },
};

const IDS: ScreenId[] = [
  'mm-tracking',
  'mm-catalog',
  'mm-booking',
  'mm-multilingual',
  'rsgm-records',
  'rsgm-schedule',
  'rsgm-reports',
  'socio-landing',
  'socio-form',
  'socio-calculator',
  'blood-symptoms',
  'blood-result',
  'blood-rules',
];

/**
 * Internal page (not linked, noindex): every code-built mockup at 600×792.
 * scripts/render-mockups.mjs screenshots these into public/projects/*.png.
 */
export default function MockupsPage() {
  return (
    <main id="main" className="mockup-sheet">
      {IDS.map((id) => (
        <figure key={id} className="mockup-frame">
          <span className="card-screen" data-shot={id}>
            <Mockup id={id} />
          </span>
          <figcaption>{id}</figcaption>
        </figure>
      ))}
    </main>
  );
}
