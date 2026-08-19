import { ScrollReveal } from '@/components/scroll-reveal'

const stats = [
  {
    value: '6',
    label: 'Live projects',
  },
  {
    value: 'B.Sc.',
    label: 'Software Engineering',
  },
  {
    value: '3',
    label: 'Interface languages',
  },
]

export function About() {
  return (
    <section id="about" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
        <ScrollReveal>
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
              About me
            </p>

            <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Turning ideas into reliable web products
            </h2>

            <div className="mt-6 space-y-4 text-pretty leading-relaxed text-muted-foreground text-justify">
              <p>
                I&apos;m Ahmadjon Karimov, a Software Engineering graduate and
                frontend developer focused on building fast, responsive web
                applications with React, Next.js and TypeScript.
              </p>

              <p>
                I turn ideas into production-ready products — from reusable
                interfaces and API integration to authentication,
                database-driven features and deployment. I value clear UX,
                maintainable code and reliable performance on every device.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex min-h-28 flex-col items-center justify-center rounded-2xl border border-border bg-card px-2 py-5 text-center backdrop-blur-md sm:p-6"
              >
                <p className="font-display text-2xl font-bold text-primary text-glow sm:text-3xl">
                  {stat.value}
                </p>

                <p className="mt-2 text-xs leading-snug text-muted-foreground sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
} 