import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

import { ProjectCard } from '@/components/project-card'
import { projects } from '@/data/projects'

export const metadata: Metadata = {
  title: 'Projects — Ahmadjon Karimov',
  description:
    'Frontend projects designed and developed by Ahmadjon Karimov.',
}

export default function ProjectsPage() {
  return (
    <main className="relative min-h-screen px-6 pb-24 pt-32 md:pb-32">
      <section className="mx-auto max-w-6xl">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <div className="mt-10 max-w-3xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
            My work
          </p>

          <h1 className="text-balance font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            All projects
          </h1>

          <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            A collection of web applications I&apos;ve designed and
            developed — from e-commerce platforms to AI tools,
            dashboards and API-based applications.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
            />
          ))}
        </div>
      </section>
    </main>
  )
}