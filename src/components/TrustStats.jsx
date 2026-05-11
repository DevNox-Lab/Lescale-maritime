import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'framer-motion'
import {
  Accessibility,
  Award,
  CalendarCheck,
  MessageSquare,
  ParkingCircle,
  Star,
  Sunset,
  Wine,
} from 'lucide-react'

const stats = [
  { icon: Star, valueTarget: 4.6, decimals: 1, label: 'Average Rating', countUp: true },
  { icon: MessageSquare, valueTarget: 222, label: 'Guest Reviews', countUp: true },
  {
    icon: Award,
    valueTarget: 178,
    label: 'Five-Star Reviews',
    countUp: true,
  },
  { icon: Sunset, valueText: 'Rooftop', label: 'Dining Experience', countUp: false },
  { icon: Wine, valueText: 'Signature', label: 'Cocktail Menu', countUp: false },
  {
    icon: CalendarCheck,
    valueText: 'Reservations',
    label: 'Accepted Daily',
    countUp: false,
  },
  {
    icon: Accessibility,
    valueText: 'Accessible',
    label: 'Full Wheelchair Access',
    countUp: false,
  },
  { icon: ParkingCircle, valueText: 'Free', label: 'Parking Available', countUp: false },
]

function CountUpDisplay({ end, decimals = 0, active }) {
  const [text, setText] = useState(() =>
    decimals > 0 ? Number(0).toFixed(decimals) : '0'
  )

  useEffect(() => {
    if (!active) return
    const controls = animate(0, end, {
      duration: 1.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        if (decimals > 0) setText(latest.toFixed(decimals))
        else setText(String(Math.round(latest)))
      },
    })
    return () => controls.stop()
  }, [active, end, decimals])

  return <span>{text}</span>
}

function StatCard({ icon: Icon, countUp, valueTarget, decimals, valueText, label, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px 0px' })

  return (
    <motion.div
      ref={ref}
      className="min-w-[240px] shrink-0 snap-center rounded-2xl border border-white/10 bg-white/5 p-6 sm:min-w-[260px] md:min-w-0"
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Icon className="mb-4 h-8 w-8 text-gold-400" aria-hidden />
      <p className="font-heading text-3xl font-semibold tabular-nums text-gold-400 sm:text-4xl">
        {countUp ? (
          <CountUpDisplay
            end={valueTarget}
            decimals={decimals ?? 0}
            active={isInView}
          />
        ) : (
          valueText
        )}
      </p>
      <p className="mt-1 text-sm text-cream-200">{label}</p>
    </motion.div>
  )
}

export default function TrustStats() {
  return (
    <section className="bg-navy-900 py-16 sm:py-20 lg:py-24" aria-label="Trust and highlights">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="-mx-4 px-4 md:mx-0 md:px-0">
          <div className="flex gap-6 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden">
            {stats.map((item, index) => (
              <StatCard key={item.label} {...item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
