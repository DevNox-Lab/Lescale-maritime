import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'

const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#rooftop', label: 'Rooftop' },
  { href: '#reservations', label: 'Reservations' },
  { href: '#takeaway', label: 'Takeaway' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#location', label: 'Location' },
]

function scrollToPreventDefault(e, href) {
  if (!href.startsWith('#')) return
  e.preventDefault()
  const el = document.querySelector(href)
  el?.scrollIntoView({ behavior: 'smooth' })
}

export default function Header() {
  const [open, setOpen] = useState(false)

  const linkClass =
    'text-sm font-medium text-cream-200 transition-colors hover:text-gold-400'

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-navy-900/95 shadow-lg shadow-navy-950/30 backdrop-blur-md">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group inline-flex shrink-0 items-center gap-2 text-gold-400"
          aria-label="L'escale Maritime home"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <img
            src="/logo.png"
            alt="L'escale Maritime"
            className="h-9 w-9 shrink-0 object-contain transition-transform group-hover:scale-105"
          />
          <span className="font-heading text-lg tracking-tight sm:text-xl">
            L&apos;escale Maritime
          </span>
        </a>

        <nav
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex"
          aria-label="Main"
        >
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={linkClass}
              onClick={(e) => scrollToPreventDefault(e, href)}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="tel:+212664641108"
            className="hidden items-center gap-2 rounded-full bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-900 shadow-sm transition-colors hover:bg-gold-400 sm:inline-flex md:gap-3 md:px-5"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden />
            Call Now
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-cream-100 transition-colors hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-nav"
            className="border-t border-white/5 bg-navy-900/98 backdrop-blur-md lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="space-y-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-cream-100 transition-colors hover:bg-white/10 hover:text-gold-400"
                  onClick={(e) => {
                    scrollToPreventDefault(e, href)
                    setOpen(false)
                  }}
                >
                  {label}
                </a>
              ))}
              <a
                href="tel:+212664641108"
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-4 py-3 text-base font-semibold text-navy-900 transition-colors hover:bg-gold-400"
                onClick={() => setOpen(false)}
              >
                <Phone className="h-5 w-5" aria-hidden />
                Call Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
