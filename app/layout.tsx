import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SiteNav } from '@/components/nav/SiteNav';
import { ScaleVars } from '@/components/system/ScaleVars';
import { AnalyticsProvider } from '@/components/system/AnalyticsProvider';
import { siteDescription, siteTitle, siteUrl } from '@/lib/site';
import { profile } from '@/content/profile';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  fallback: ['system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains',
  fallback: ['ui-monospace', 'Menlo', 'Consolas', 'monospace'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: `%s — ${profile.name}` },
  description: siteDescription,
  applicationName: profile.name,
  authors: [{ name: profile.fullName, url: profile.linkedinUrl }],
  creator: profile.fullName,
  keywords: [
    'Front-End Developer',
    'React',
    'Next.js',
    'Tailwind CSS',
    'Jember',
    'Indonesia',
    profile.fullName,
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: profile.fullName,
    title: siteTitle,
    description: siteDescription,
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: siteTitle, description: siteDescription },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: '#F2EFEA',
  colorScheme: 'light',
};

/**
 * Runs before first paint:
 *  - .js       JavaScript is available
 *  - .motion   choreographed layout (skipped for prefers-reduced-motion)
 *  - .intro    home-page load sequence
 *  - .can-blur blur filters only on desktop with > 4 cores (PRD performance rule)
 * Failsafe: if the motion engine has not booted 5s after `load`, fall back to
 * the static layout so content is never stuck hidden.
 */
const bootScript = `(function(){try{var d=document.documentElement,c=d.classList;c.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;c.add('motion');var w=innerWidth,h=innerHeight;if((navigator.hardwareConcurrency||0)>4&&!(w<820&&w<h*1.1))c.add('can-blur');if(location.pathname==='/'){if(!location.hash)c.add('intro');addEventListener('load',function(){setTimeout(function(){if(!window.__motionReady){c.remove('motion','intro');c.add('motion-failed')}},5000)})}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteNav />
        {children}
        <ScaleVars />
        <AnalyticsProvider />
      </body>
    </html>
  );
}
