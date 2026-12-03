/**
 * Canonical site URL. Set NEXT_PUBLIC_SITE_URL once the domain is chosen
 * (see "Pertanyaan terbuka" in docs/PRD.md). On Vercel the production URL is
 * used automatically.
 */
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return 'http://localhost:3000';
}

export const siteUrl = resolveSiteUrl().replace(/\/$/, '');

export const siteTitle = 'Indra Maulidana — Front-End Developer';
export const siteDescription =
  'Mochammad Indra Maulidana is a front-end developer from Jember, Indonesia, building fast, accessible web products with React, Next.js and Tailwind CSS.';
