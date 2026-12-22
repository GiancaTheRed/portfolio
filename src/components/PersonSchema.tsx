// =====================================================================
// STRUCTURED DATA (schema.org Person): tells search engines who the site is about,
// with role and linked profiles. Not visible on the page. Data comes from profile.ts only.
// =====================================================================
import { profile } from '../data/profile';
import { SITE_URL } from '../site';

export function PersonSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: 'Frontend Engineer',
    description: profile.tagline,
    ...(SITE_URL && { url: SITE_URL }),
    address: { '@type': 'PostalAddress', addressCountry: 'IT' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Politecnico di Torino' },
    knowsAbout: ['React', 'TypeScript', 'JavaScript', 'three.js', 'd3.js', 'Data visualization', 'Virtual reality', 'Game design', 'World building'],
    sameAs: [profile.linkedin, profile.github].filter(Boolean),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
