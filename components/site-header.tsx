'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

import { cn } from '@/lib/utils'
import { WeatherThemeControl } from './weather-theme-control'

const links = [
  { label: 'Projects', href: '/#projects' },
  { label: 'Skills', href: '/#skills' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16)
    }

    onScroll()

    window.addEventListener('scroll', onScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-border bg-background/70 backdrop-blur-xl'
          : 'border-b border-transparent',
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="/#top"
          onClick={() => setOpen(false)}
          className="font-display text-lg font-bold tracking-tight text-foreground"
        >
          AK<span className="text-primary">.</span>
        </a>

        {/* Desktop navigatsiya */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop boshqaruvlar */}
        <div className="hidden items-center gap-3 md:flex">
          <WeatherThemeControl />

          <a
            href="/#contact"
            className="rounded-full border border-primary/40 bg-primary/10 px-5 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
          >
            Let&apos;s talk
          </a>
        </div>

        {/* Mobil menyu tugmasi */}
        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground md:hidden"
        >
          {open ? (
            <X
              className="h-5 w-5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          ) : (
            <Menu
              className="h-5 w-5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          )}
        </button>
      </div>

      {/* Mobil navigatsiya */}
      {open && (
        <nav
          id="mobile-navigation"
          className="border-t border-border bg-background/90 backdrop-blur-xl md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col px-6 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}

            <div className="mt-3 border-t border-border pt-4">
              <WeatherThemeControl
                onSelect={() => setOpen(false)}
              />
            </div>

            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Let&apos;s talk
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}