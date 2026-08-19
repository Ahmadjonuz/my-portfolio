import { ArrowDown } from 'lucide-react'
import { HeroWeatherScene } from '@/components/hero-weather-scene'

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      <HeroWeatherScene  />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium tracking-wide text-muted-foreground backdrop-blur-md">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          React · Next.js · TypeScript
        </p>

        <h1 className="text-balance font-display text-5xl font-bold leading-[1.05] tracking-tight text-foreground text-glow sm:text-7xl md:text-8xl">
          Ahmadjon Karimov
        </h1>

        <p className="mt-4 font-display text-xl font-medium text-primary sm:text-2xl md:text-3xl">
          Frontend Developer
        </p>

        <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foegrround sm:text-lg">
          I build digital experiences that feel alive.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#projects"
            className="w-full rounded-full bg-primary px-8 py-3 text-center text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03] sm:w-auto"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="w-full rounded-full border border-border bg-card px-8 py-3 text-center text-sm font-semibold text-foreground backdrop-blur-md transition-colors hover:bg-secondary sm:w-auto"
          >
            Get in touch
          </a>
        </div>
      </div>

      <a
        href="#projects"
        aria-label="Scroll to projects"
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  )
}
