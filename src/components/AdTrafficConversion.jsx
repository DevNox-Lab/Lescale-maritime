import { motion } from 'framer-motion'
import {
  CalendarCheck,
  MapPin,
  ShoppingBag,
  Target,
  Truck,
} from 'lucide-react'

function InstagramOutline({ className, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

const cards = [
  {
    title: 'Paid Ad Traffic',
    Icon: Target,
    description:
      'Capture visitors from Google and Meta ads with a conversion-optimized landing page.',
  },
  {
    title: 'Social Media Visitors',
    Icon: InstagramOutline,
    description:
      'Convert Instagram followers into direct reservations and menu views.',
  },
  {
    title: 'Direct Reservation Funnel',
    Icon: CalendarCheck,
    description:
      'Let guests reserve tables without calling — reduce missed bookings.',
  },
  {
    title: 'Takeaway Conversion',
    Icon: ShoppingBag,
    description: 'Make takeaway ordering simple and accessible from any device.',
  },
  {
    title: 'Google Maps / Directions',
    Icon: MapPin,
    description:
      'One tap to get directions — capture walk-in traffic from search.',
  },
  {
    title: 'Third-Party Delivery',
    Icon: Truck,
    description:
      'Hand off delivery-ready customers to your delivery app partner.',
  },
]

export default function AdTrafficConversion() {
  return (
    <section
      id="conversion"
      className="bg-cream-50 py-16 sm:py-20 lg:py-24"
      aria-labelledby="conversion-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 inline-flex items-center rounded-full border border-gold-200 bg-gold-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-800">
            Why This Website Matters
          </p>
          <h2
            id="conversion-heading"
            className="font-heading text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl lg:text-[2.75rem] lg:leading-tight"
          >
            Turn Ad Clicks Into Real Business
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy-600 sm:text-lg">
            L&apos;escale Maritime already invests in ads and social media. A
            dedicated website can turn that attention into reservations, calls,
            takeaway requests, delivery clicks, and directions.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ title, Icon, description }, i) => (
            <motion.article
              key={title}
              className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition hover:shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px 0px' }}
              transition={{
                duration: 0.45,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-navy-800 via-navy-700 to-gold-400 text-white shadow-inner shadow-black/10"
                aria-hidden
              >
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="font-semibold text-navy-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-600">
                {description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
