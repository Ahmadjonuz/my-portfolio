'use client'

import { useEffect, useRef } from 'react'

import {
  Code2,
  Palette,
  Database,
  Rocket,
} from 'lucide-react'


const skillGroups = [
  {
    title: 'Frontend',
    icon: Code2,
    items: ['JavaScript', 'TypeScript', 'React', 'Next.js'],
  },
  {
    title: 'UI & Styling',
    icon: Palette,
    items: [
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'shadcn/ui',
      'Framer Motion',
    ],
  },
  {
    title: 'Backend & Data',
    icon: Database,
    items: [
      'Supabase',
      'PostgreSQL',
      'Prisma',
      'Express.js',
      'NextAuth.js',
    ],
  },
  {
    title: 'Tools & Deployment',
    icon: Rocket,
    items: ['Git', 'GitHub', 'Vercel', 'npm', 'Figma'],
  },
]

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const cards =
      sectionRef.current?.querySelectorAll<HTMLElement>(
        '[data-skill-card]',
      )

    if (!cards) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          const card = entry.target as HTMLElement
          card.dataset.visible = 'true'

          observer.unobserve(card)
        })
      },
      {
        threshold: 0.25,
      },
    )

    cards.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="skills" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Toolkit
          </p>
          <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Skills &amp; technologies
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            The technologies I use to build fast, accessible and production-ready
            web applications.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => {
            const Icon = group.icon

            return (
              <div
                key={group.title}
                data-skill-card
                data-visible="false"
                style={{
                  transitionDelay: `${index * 120}ms`,
                }}
                className="h-full translate-y-8 opacity-0 transition-[transform,opacity] duration-700 ease-out data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none"
              >
                <article className="group relative h-full overflow-hidden rounded-2xl border border-border/80 bg-card/70 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </span>

                    <span className="text-xs font-medium text-muted-foreground/60">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-primary">
                    {group.title}
                  </h3>

                  <ul className="mt-4 space-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm text-foreground"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-primary transition-transform duration-300 group-hover:scale-125" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
