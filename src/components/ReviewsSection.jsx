import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { reviews } from '../data/businessData'

const DISTRIBUTION = [
  { stars: 5, count: 178 },
  { stars: 4, count: 24 },
  { stars: 3, count: 5 },
  { stars: 2, count: 5 },
  { stars: 1, count: 10 },
]
const TOTAL_REVIEWS = 222

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
}

const cardReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
}

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`h-4 w-4 ${n <= rating ? 'fill-gold-400 text-gold-400' : 'fill-transparent text-navy-200'}`}
          aria-hidden
        />
      ))}
    </div>
  )
}

export default function ReviewsSection() {
  return (
    <section id="reviews" className="scroll-mt-24 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <span className="mb-6 inline-flex items-center rounded-full border border-navy-200 bg-white px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-wider text-navy-700">
          Guest Reviews
        </span>

        <div className="mb-12 flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-wrap items-end gap-6">
            <div className="flex items-baseline gap-2">
              <span className="font-heading text-5xl font-semibold text-navy-900 md:text-6xl">4.6</span>
              <Star className="h-10 w-10 fill-gold-400 text-gold-400 md:h-12 md:w-12" aria-hidden />
              <span className="font-heading text-lg text-navy-900 md:text-xl">out of 5</span>
            </div>
            <span className="inline-flex rounded-full border border-ocean-200 bg-ocean-50 px-3 py-1 text-sm font-semibold text-navy-800">
              222 reviews
            </span>
            <span className="inline-flex rounded-full border border-gold-300 bg-gold-50 px-3 py-1 text-sm font-semibold text-navy-800">
              178 five-star reviews
            </span>
          </div>

          <div className="w-full max-w-md space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-navy-400">Rating breakdown</p>
            {DISTRIBUTION.map(({ stars, count }) => (
              <div key={stars} className="flex items-center gap-3 text-sm">
                <span className="w-14 shrink-0 font-medium tabular-nums text-navy-700">{stars}-star</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-cream-200">
                  <div
                    className="h-full rounded-full bg-gold-400 transition-[width] duration-500"
                    style={{ width: `${(count / TOTAL_REVIEWS) * 100}%` }}
                  />
                </div>
                <span className="w-8 shrink-0 text-right tabular-nums text-navy-600">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          {reviews.map(({ name, rating, text, date, avatar }) => (
            <motion.article
              key={`${name}-${date}`}
              variants={cardReveal}
              className="rounded-2xl border border-cream-300/50 bg-cream-50 p-6"
            >
              <StarRating rating={rating} />
              <p className="mt-4 font-body italic text-navy-700">&ldquo;{text}&rdquo;</p>
              <div className="mt-5 flex items-center gap-3">
                {avatar && (
                  <img
                    src={avatar}
                    alt={name}
                    className="h-10 w-10 rounded-full object-cover ring-2 ring-cream-300"
                    loading="lazy"
                  />
                )}
                <div>
                  <p className="font-semibold text-navy-900">{name}</p>
                  <p className="text-sm text-navy-400">{date}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
