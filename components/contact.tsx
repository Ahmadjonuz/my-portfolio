import { Mail } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'

const socials = [
  { label: 'GitHub', href: 'https://github.com/Ahmadjonuz' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/ahmadjon-karimov' },
  { label: 'Twitter', href: 'https://twitter.com' },
]

export function Contact() {
  return (
    <section id="contact" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <ScrollReveal>
          <div className="overflow-hidden rounded-3xl border border-border bg-card p-8 text-center backdrop-blur-md sm:p-14">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Contact
            </p>
            <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Let&apos;s build something alive
            </h2>
            <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
              Have a project in mind or just want to say hello? My inbox is always
              open.
            </p>

            <a
              href="mailto:karimovahmadjon001@gmail.com"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03] sm:w-auto sm:px-8"
            >
              <Mail className="h-4 w-4 shrink-0" />

              <span className="sm:hidden">Send me an email</span>

              <span className="hidden sm:inline">
                karimovahmadjon001@gmail.com
              </span>
            </a>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-border px-5 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
