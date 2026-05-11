import { motion } from 'framer-motion'
import { ExternalLink, MapPin, Phone } from 'lucide-react'

const MAPS_URL =
  'https://www.google.com/maps/place/L%27escale+Maritime/data=!4m7!3m6!1s0xda04509c3b37423:0x22f3c8ddf603fe7e!8m2!3d33.8999427!4d-5.541845!16s%2Fg%2F11qnb7cvlv'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
}

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-ocean-900 pb-0 pt-0">
      <div className="relative leading-none text-cream-100" aria-hidden>
        <svg
          className="block h-12 w-full md:h-16"
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="currentColor"
            d="M0,0 L1440,0 L1440,28 C1080,8 720,52 360,26 C240,18 120,22 0,30 Z"
          />
        </svg>
      </div>

      <div className="relative px-4 pb-8 pt-10 sm:px-6 md:pt-14 lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.08),transparent_55%)]" aria-hidden />

        <motion.div
          className="mx-auto max-w-4xl text-center"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          <motion.p variants={fadeUp} className="font-body text-sm text-gold-400 md:text-base">
            Turn every ad click into a reservation, order, or visit.
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 font-heading text-4xl font-semibold leading-tight text-white md:text-5xl"
          >
            Reserve Your Rooftop Fine Dining Experience Today
          </motion.h2>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap"
          >
            <a
              href="#reservations"
              className="inline-flex w-full min-w-[12rem] items-center justify-center rounded-xl bg-gold-500 px-8 py-3 font-semibold text-navy-900 transition hover:bg-gold-400 sm:w-auto"
            >
              Reserve a Table
            </a>
            <a
              href="#takeaway"
              className="inline-flex w-full min-w-[12rem] items-center justify-center rounded-xl border-2 border-gold-400 px-8 py-3 font-semibold text-gold-400 transition hover:bg-gold-400/10 sm:w-auto"
            >
              Order Takeaway
            </a>
            <a
              href="tel:+212664641108"
              className="inline-flex w-full min-w-[12rem] items-center justify-center rounded-xl border border-cream-300/30 px-8 py-3 font-semibold text-cream-200 transition hover:border-cream-300/60 hover:bg-white/5 sm:w-auto"
            >
              Call Now
            </a>
          </motion.div>
        </motion.div>
      </div>

      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center font-body text-sm text-navy-400 sm:px-6 lg:px-8">
          <p className="mb-4">© 2026 L&apos;escale Maritime — Fine Dining in Meknès</p>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2" aria-label="Footer">
            <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span className="text-navy-500">Instagram</span>
              <a
                href="https://www.instagram.com/escalemaritime.2/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline-offset-2 hover:text-cream-200 hover:underline"
              >
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden /> @escalemaritime.2
              </a>
              <a
                href="https://www.instagram.com/escale.maritime.officiel1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline-offset-2 hover:text-cream-200 hover:underline"
              >
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden /> @escale.maritime.officiel1
              </a>
            </span>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 underline-offset-2 hover:text-cream-200 hover:underline"
            >
              <MapPin className="h-4 w-4" aria-hidden /> Google Maps
            </a>
            <a href="tel:+212664641108" className="inline-flex items-center gap-1.5 underline-offset-2 hover:text-cream-200 hover:underline">
              <Phone className="h-4 w-4" aria-hidden /> Phone
            </a>
          </nav>
        </div>
      </footer>
    </section>
  )
}
