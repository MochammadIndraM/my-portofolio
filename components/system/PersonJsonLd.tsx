import { certifications, profile, skillGroups } from '@/content/profile';
import { siteUrl } from '@/lib/site';

/** JSON-LD Person (name, job title, location, LinkedIn) for search engines. */
export function PersonJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.fullName,
    alternateName: profile.name,
    jobTitle: profile.role,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jember',
      addressRegion: 'East Java',
      addressCountry: 'ID',
    },
    sameAs: [profile.linkedinUrl, profile.githubUrl].filter(Boolean),
    alumniOf: { '@type': 'CollegeOrUniversity', name: profile.education.school },
    knowsAbout: skillGroups.flatMap((g) => g.items),
    hasCredential: certifications.map((c) => ({
      '@type': 'EducationalOccupationalCredential',
      name: `${c.title} (${c.issuer})`,
      recognizedBy: { '@type': 'Organization', name: 'BNSP' },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
