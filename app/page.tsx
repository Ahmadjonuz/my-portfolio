import { AtmosphereBackground } from '@/components/atmosphere-background'
// import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Projects } from '@/components/projects'
import { Skills } from '@/components/skills'
import { About } from '@/components/about'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'


const personStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ahmadjon Karimov',
  alternateName: [
    'Karimov Ahmadjon',
    'karimovahmadjon',
    'Ahmadjonuz',
  ],
  url: 'https://akhmadjon.uz',
  image: 'https://akhmadjon.uz/opengraph-image.png',
  jobTitle: 'Frontend Developer',
  knowsAbout: [
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'Tailwind CSS',
    'Supabase',
  ],
  sameAs: [
    'https://github.com/Ahmadjonuz',
    'https://www.linkedin.com/in/ahmadjon-karimov-b2409625a/',
    'https://x.com/K_Ahmadjon',
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personStructuredData).replace(/</g, '\\u003c'),
        }}
      />
      <AtmosphereBackground />
      {/* <SiteHeader /> */}
      <main>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
