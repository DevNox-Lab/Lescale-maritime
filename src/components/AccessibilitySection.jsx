import { motion } from 'framer-motion'
import {
  Accessibility,
  Armchair,
  Baby,
  Car,
  CreditCard,
  DoorOpen,
  ParkingCircle,
  Wallet,
} from 'lucide-react'

const ITEMS = [
  { title: 'Wheelchair-Accessible Car Park', Icon: Accessibility },
  { title: 'Wheelchair-Accessible Entrance', Icon: DoorOpen },
  { title: 'Wheelchair-Accessible Seating', Icon: Armchair },
  { title: 'Free Street Parking', Icon: ParkingCircle },
  { title: 'Free Parking Lot', Icon: Car },
  { title: 'Credit Cards Accepted', Icon: CreditCard },
  { title: 'Debit Cards Accepted', Icon: Wallet },
  { title: 'Good for Kids', Icon: Baby },
]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
}

const item = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
}

export default function AccessibilitySection() {
  return (
    <section id="accessibility" className="scroll-mt-24 bg-cream-50 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-12 text-center md:text-left"
        >
          <span className="mb-6 inline-flex items-center rounded-full border border-navy-200 bg-white px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-wider text-navy-700">
            Accessibility & Convenience
          </span>
          <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-navy-900 md:text-4xl">
            Everyone Is Welcome
          </h2>
        </motion.div>

        <motion.ul
          className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-32px' }}
        >
          {ITEMS.map(({ title, Icon }) => (
            <motion.li key={title} variants={item}>
              <div className="h-full rounded-xl border border-navy-100 bg-white p-4 text-center">
                <Icon className="mx-auto h-8 w-8 text-navy-600" aria-hidden strokeWidth={1.75} />
                <p className="mt-3 text-sm font-medium text-navy-700">{title}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
