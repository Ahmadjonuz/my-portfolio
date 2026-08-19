export function SiteFooter() {
  return (
    <footer className="relative border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <a
          href="/#top"
          className="font-display text-lg font-bold tracking-tight text-foreground transition-colors hover:text-primary"
        >
          Ahmadjon Karimov<span className="text-primary">.</span>
        </a>

        <p className="text-center text-sm text-muted-foreground sm:text-right">
          &copy; {new Date().getFullYear()} Ahmadjon Karimov. Built with Next.js
          &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  )
} 