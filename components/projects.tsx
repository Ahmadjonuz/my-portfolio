import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { ProjectCard } from '@/components/project-card'
import { projects } from '@/data/projects'

export function Projects() {
  const featuredProjects = projects.filter(
    (project) => project.featured,
  )

  return (
    <section
      id="projects"
      className="relative px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Selected work
          </p>

          <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Projects I&apos;m proud of
          </h2>

          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            A selection of interfaces I&apos;ve designed and built —
            each focused on clarity, speed and a touch of life.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
          >
            View all projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}