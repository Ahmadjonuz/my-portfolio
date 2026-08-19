'use client'

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, GitFork } from 'lucide-react'

import type { Project } from '@/data/projects'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const card = cardRef.current

    if (!card) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    if (reduceMotion.matches) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(card)
        }
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      },
    )

    observer.observe(card)

    return () => observer.disconnect()
  }, [])

  return (
    <article
      ref={cardRef}
      className={`group overflow-hidden rounded-2xl border border-border bg-card backdrop-blur-md transition-all duration-700 ease-out hover:border-primary/40 ${
        isVisible
          ? 'translate-y-0 scale-100 opacity-100 blur-0'
          : 'translate-y-10 scale-[0.97] opacity-0 blur-[3px]'
      }`}
    >
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`${project.name} loyihasini ochish`}
        className="block"
      >
        <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/10]">
          <picture>
            <source
              media="(max-width: 639px)"
              srcSet={project.mobileImage}
            />

            <img
              src={project.image}
              alt={`${project.name} project interface`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </picture>

          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        </div>
      </a>

      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-foreground">
          {project.name}
        </h3>

        <p className="mt-1 text-sm text-primary">
          {project.tagline}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs text-muted-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Live demo
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            <GitFork className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>
    </article>
  )
}