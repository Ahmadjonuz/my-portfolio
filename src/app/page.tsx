import Portfolio from '@/components/Portfolio';
import { SITE } from '@/lib/content';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  url: SITE.url,
  jobTitle: 'Frontend Developer',
  address: { '@type': 'PostalAddress', addressLocality: 'Tashkent', addressCountry: 'UZ' },
  alumniOf: 'Tashkent University of Information Technologies',
  knowsAbout: ['Frontend development', 'Next.js', 'React', 'TypeScript', 'Network engineering', 'Linux', 'DevOps'],
  sameAs: [SITE.github],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Portfolio />
    </>
  );
}
