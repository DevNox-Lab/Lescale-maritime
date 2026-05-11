import { motion } from 'framer-motion'
import {
  Cake,
  Globe,
  Sparkles,
  Star,
  Sunset,
  Users,
  UtensilsCrossed,
  Volume2,
  Wine,
} from 'lucide-react'

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

const FEATURES = [
  { Icon: Sunset, label: 'Rooftop seating' },
  { Icon: Wine, label: 'Great cocktails' },
  { Icon: Cake, label: 'Great dessert' },
  { Icon: Sparkles, label: 'Cosy & trendy atmosphere' },
  { Icon: Volume2, label: 'Quiet fine-dining setting' },
  { Icon: UtensilsCrossed, label: 'Lunch & dinner' },
  { Icon: Globe, label: 'Tourist-friendly' },
  { Icon: Users, label: 'Group dining' },
]

export default function RooftopCocktail() {
  return (
    <motion.section
      id="rooftop"
      className="relative overflow-hidden bg-gradient-to-b from-navy-900 to-navy-800 py-16 sm:py-20 lg:py-24"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-80px 0px' }}
      transition={{ duration: 0.5 }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(244,208,63,0.06),transparent)]" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px 0px' }}
          >
            <motion.p
              variants={item}
              className="mb-4 inline-flex items-center rounded-full border border-gold-400/30 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-400"
            >
              Rooftop & Cocktails
            </motion.p>
            <motion.h2
              variants={item}
              className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight"
            >
              Evenings Above the City
            </motion.h2>
            <motion.p
              variants={item}
              className="mt-4 text-base leading-relaxed text-cream-200 sm:text-lg"
            >
              Experience fine dining on our rooftop terrace with handcrafted cocktails, stunning
              views, and an atmosphere that blends elegance with Mediterranean warmth.
            </motion.p>

            <motion.ul
              variants={container}
              className="mt-8 grid grid-cols-2 gap-x-4 gap-y-3 sm:gap-x-6"
              role="list"
            >
              {FEATURES.map(({ Icon, label }) => (
                <motion.li key={label} variants={item} className="flex items-center gap-2">
                  <Icon className="h-5 w-5 shrink-0 text-gold-400" aria-hidden />
                  <span className="text-sm text-cream-200 sm:text-base">{label}</span>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div variants={item} className="mt-10">
              <a
                href="#reservations"
                className="inline-flex items-center justify-center rounded-xl bg-gold-500 px-8 py-3 font-semibold text-navy-900 shadow-lg shadow-black/20 transition-colors hover:bg-gold-400"
              >
                Plan a Rooftop Evening
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative min-h-[280px] sm:min-h-[340px] lg:min-h-[420px]"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px 0px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative flex h-full min-h-[inherit] flex-col items-center justify-center overflow-hidden rounded-2xl shadow-xl ring-1 ring-white/10">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format&fit=crop"
                alt="Rooftop terrace dining with warm evening lighting"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/40 to-transparent" />
              <div className="relative z-10 flex flex-col items-center gap-3 p-10">
                <Wine className="h-12 w-12 text-gold-400" aria-hidden />
                <p className="text-center font-heading text-3xl font-semibold text-white sm:text-4xl">
                  Rooftop Terrace
                </p>
                <p className="text-sm text-cream-200">Cocktails & Sunsets</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
