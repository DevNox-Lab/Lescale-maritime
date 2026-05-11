import { motion } from 'framer-motion'
import { useId } from 'react'
import {
  Clock,
  MapPin,
  Star,
  Users,
  UtensilsCrossed,
  Wine,
} from 'lucide-react'

const contentContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.075, delayChildren: 0.12 },
  },
}

const badgeStagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05, delayChildren: 0.02 },
  },
}

const fadeItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

const BADGES = [
  {
    icon: Star,
    text: '4.6 ★',
    className: 'inline-flex rounded-full bg-gold-500 px-3 py-1.5 text-sm font-semibold text-navy-900 shadow-sm ring-2 ring-gold-300/50',
    iconClass: 'text-navy-900',
  },
  {
    icon: Users,
    text: '222 Reviews',
  },
  {
    icon: Star,
    text: '178 Five-Star Reviews',
  },
  {
    icon: MapPin,
    text: 'Rooftop Seating',
  },
  {
    icon: Wine,
    text: 'Great Cocktails',
  },
  {
    icon: Clock,
    text: 'Open 11 AM–10 PM',
  },
  {
    icon: Clock,
    text: 'Friday Closed',
    className: 'inline-flex rounded-full bg-red-500/90 px-3 py-1.5 text-sm font-semibold text-white shadow-sm ring-1 ring-red-400/50',
    iconClass: 'text-white',
  },
]

export default function Hero() {
  const patternId = useId().replace(/:/g, '')
  return (
    <section className="relative isolate flex min-h-[calc(100svh-5rem)] overflow-hidden pb-0 pt-16 sm:pt-20 md:min-h-[calc(100dvh-5rem)] md:pt-24">
      <img
        src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1920&q=80&auto=format&fit=crop"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy-900/90 via-navy-800/85 to-ocean-900/90"
        aria-hidden
      />

      <div className="pointer-events-none absolute -left-40 top-[12%] h-[38rem] w-[38rem] rounded-full bg-ocean-500/15 blur-[100px]" aria-hidden />
      <div className="pointer-events-none absolute -right-48 bottom-[10%] h-[42rem] w-[42rem] rounded-full bg-ocean-400/12 blur-[120px]" aria-hidden />
      <div className="pointer-events-none absolute left-1/2 top-[32%] h-[28rem] w-[120vw] max-w-none -translate-x-1/2 rounded-[100%] border border-white/5 bg-transparent shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]" aria-hidden />
      <div
        className="pointer-events-none absolute inset-x-[-20%] bottom-[18%] h-40 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,transparent_70%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-[62%] h-px bg-gradient-to-r from-transparent via-gold-400/25 to-transparent"
        aria-hidden
      />

      <svg
        className="pointer-events-none absolute inset-x-0 bottom-[12%] h-56 w-full text-white/[0.04]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id={`wm-grid-${patternId}`} width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M0 48V0h48" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#wm-grid-${patternId})`} />
      </svg>

      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 pb-32 sm:px-6 lg:px-8"
        variants={contentContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.ul
          className="mb-10 flex flex-wrap justify-center gap-2"
          role="list"
          variants={badgeStagger}
        >
          {BADGES.map(({ icon: Icon, text, className, iconClass }) => (
            <motion.li key={text} variants={fadeItem}>
              <span
                className={
                  className ??
                  'inline-flex rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium text-cream-100 shadow-sm backdrop-blur-md ring-1 ring-white/10'
                }
              >
                <span className="inline-flex items-center gap-1.5">
                  <Icon className={`h-3.5 w-3.5 shrink-0 ${iconClass ?? 'text-gold-400'}`} aria-hidden />
                  {text}
                </span>
              </span>
            </motion.li>
          ))}
        </motion.ul>

        <motion.h1
          variants={fadeItem}
          className="mx-auto mb-6 text-center font-heading text-5xl font-semibold leading-[1.05] tracking-tight text-white md:text-7xl md:leading-[1.02]"
        >
          <span className="text-gold-400">Fine dining</span> and{' '}
          <span className="text-gold-400">rooftop evenings</span>{' '}
          in{' '}
          <span className="text-gold-400">Meknès</span>.
        </motion.h1>

        <motion.p
          variants={fadeItem}
          className="mx-auto mb-10 max-w-3xl text-center text-lg text-cream-200 md:text-xl md:leading-relaxed"
        >
          Discover L&apos;escale Maritime — a refined destination for lunch, dinner, cocktails,
          desserts, rooftop seating, takeaway, and memorable dining experiences.
        </motion.p>

        <motion.div
          variants={fadeItem}
          className="mx-auto flex w-full flex-col gap-3 sm:max-w-2xl sm:flex-row sm:items-center sm:justify-center"
        >
          <a
            href="#reservations"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-center text-base font-semibold text-navy-900 shadow-lg shadow-black/20 transition-colors hover:bg-gold-400 sm:flex-none md:py-4 md:text-lg"
          >
            <UtensilsCrossed className="h-5 w-5 shrink-0" aria-hidden />
            Reserve a Table
          </a>
          <a
            href="#menu"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-gold-400 px-7 py-3.5 text-center text-base font-semibold text-gold-400 transition-colors hover:bg-gold-400/10 sm:flex-none md:py-4 md:text-lg"
          >
            View Menu
          </a>
          <a
            href="#takeaway"
            className="inline-flex flex-1 items-center justify-center rounded-full border border-cream-300/30 px-7 py-3.5 text-center text-base font-semibold text-cream-200 transition-colors hover:bg-white/5 sm:flex-none md:py-4 md:text-lg"
          >
            Order Takeaway
          </a>
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1]" aria-hidden>
        <svg
          className="block w-full translate-y-[1px]"
          viewBox="0 0 1440 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          style={{ minHeight: '5rem', height: 'clamp(5rem, 12vw, 8rem)' }}
        >
          <path
            d="M0 85L60 71C120 58 240 31 360 38C480 45 600 87 720 93C840 98 960 71 1080 60C1200 48 1320 49 1380 50L1440 50V140H1380H60H0V85Z"
            className="fill-cream-50"
          />
          <path
            d="M0 105L72 93C144 82 288 61 432 71C576 82 720 117 864 117C1008 118 1152 86 1296 75C1392 68 1434 71 1440 72V140H60H0V105Z"
            className="fill-cream-50/90"
          />
          <path
            d="M0 120Q180 92 360 102T720 118T1080 100T1440 118V140H0V120Z"
            className="fill-cream-50"
          />
        </svg>
      </div>
    </section>
  )
}
