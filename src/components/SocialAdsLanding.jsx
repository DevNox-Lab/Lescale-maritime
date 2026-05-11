import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { useId } from 'react'

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
}

const WITHOUT = [
  'Ad clicks go to Instagram',
  'Visitors browse and leave',
  'No reservation capture',
  'No menu discovery',
  'No call-to-action funnel',
  'Lost revenue',
]

const WITH = [
  'Ad clicks land on conversion page',
  'Instant reservation form',
  'Full menu discovery',
  'Direct call button',
  'Google Maps directions',
  'Delivery app handoff',
]

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=L%27escale%20Maritime%20Mekn%C3%A8s'

export default function SocialAdsLanding() {
  const patternId = useId().replace(/:/g, '')
  return (
    <motion.section
      id="social-landing"
      className="relative overflow-hidden bg-navy-900 py-16 sm:py-20 lg:py-24"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-80px 0px' }}
      transition={{ duration: 0.5 }}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(56,189,248,0.08),transparent_50%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_10%_80%,rgba(212,175,55,0.06),transparent_45%)]"
        aria-hidden
      />
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.035]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id={`sal-grid-${patternId}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M0 40V0h40" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#sal-grid-${patternId})`} />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px 0px' }}
        >
          <motion.p
            variants={fadeUp}
            className="mb-4 inline-flex items-center rounded-full border border-gold-400/35 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-400"
          >
            Ad Traffic Landing
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
          >
            Stop Sending Ad Clicks to Instagram
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-base leading-relaxed text-cream-200 sm:text-lg">
            Send ad clicks here instead of only to Instagram. A dedicated website captures every visitor and converts them into action.
          </motion.p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <motion.div
            className="rounded-2xl border border-red-500/30 bg-red-900/20 p-6"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px 0px' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="text-lg font-semibold text-red-400">Current Flow</h3>
            <ul className="mt-5 space-y-3" role="list">
              {WITHOUT.map((text) => (
                <li key={text} className="flex items-start gap-2.5">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-hidden />
                  <span className="text-sm leading-relaxed text-cream-200">{text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="rounded-2xl border border-green-500/30 bg-green-900/20 p-6"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px 0px' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="text-lg font-semibold text-green-400">With This Website</h3>
            <ul className="mt-5 space-y-3" role="list">
              {WITH.map((text) => (
                <li key={text} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-green-400" aria-hidden />
                  <span className="text-sm leading-relaxed text-cream-200">{text}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.a
            variants={fadeUp}
            href="#reservations"
            className="inline-flex min-w-[140px] items-center justify-center rounded-xl bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-900 shadow-lg shadow-black/25 transition-colors hover:bg-gold-400"
          >
            Reserve a Table
          </motion.a>
          <motion.a
            variants={fadeUp}
            href="#menu"
            className="inline-flex min-w-[140px] items-center justify-center rounded-xl border-2 border-gold-400/80 px-6 py-3 text-sm font-semibold text-gold-400 transition-colors hover:bg-gold-400/10"
          >
            View Menu
          </motion.a>
          <motion.a
            variants={fadeUp}
            href="tel:+212664641108"
            className="inline-flex min-w-[140px] items-center justify-center rounded-xl border border-cream-200/40 px-6 py-3 text-sm font-semibold text-cream-100 transition-colors hover:bg-white/5"
          >
            Call Now
          </motion.a>
          <motion.a
            variants={fadeUp}
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-w-[140px] items-center justify-center rounded-xl border border-cream-200/40 px-6 py-3 text-sm font-semibold text-cream-100 transition-colors hover:bg-white/5"
          >
            Get Directions
          </motion.a>
        </motion.div>
      </div>
    </motion.section>
  )
}
