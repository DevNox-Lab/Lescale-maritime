import { motion } from 'framer-motion'
import { Phone, ShoppingBag, Truck } from 'lucide-react'

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
}

const cards = [
  {
    title: 'Call for Takeaway',
    Icon: Phone,
    body: 'Call us directly to place your takeaway order',
    href: 'tel:+212664641108',
    btnLabel: 'Call +212 6 64 64 11 08',
    note: null,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=75&auto=format&fit=crop',
  },
  {
    title: 'Browse Takeaway Menu',
    Icon: ShoppingBag,
    body: 'View our takeaway-friendly dishes and lunch boxes',
    href: '#menu',
    btnLabel: 'View Takeaway Menu',
    note: null,
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=75&auto=format&fit=crop',
  },
  {
    title: 'Delivery via Partner App',
    Icon: Truck,
    body: 'Order delivery through our third-party delivery partner',
    href: '#',
    btnLabel: 'Continue to Delivery App',
    note: 'Delivery handled by third-party app',
    image: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?w=400&q=75&auto=format&fit=crop',
  },
]

export default function TakeawayDelivery() {
  return (
    <motion.section
      id="takeaway"
      className="relative bg-cream-50 py-16 sm:py-20 lg:py-24"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-80px 0px' }}
      transition={{ duration: 0.45 }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px 0px' }}
        >
          <motion.p
            variants={fadeUp}
            className="mb-4 inline-flex items-center rounded-full border border-gold-200 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-800"
          >
            Takeaway & Delivery
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-heading text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl"
          >
            Enjoy at Home
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-base leading-relaxed text-navy-600 sm:text-lg">
            L&apos;escale Maritime offers direct takeaway. Delivery is available through our third-party delivery partner.
          </motion.p>
        </motion.div>

        <motion.div
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          {cards.map(({ title, Icon, body, href, btnLabel, note, image }) => (
            <motion.article
              key={title}
              variants={fadeUp}
              className="flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm"
            >
              <div className="relative h-36 w-full overflow-hidden bg-navy-50">
                <img
                  src={image}
                  alt={title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/60 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400"
                  aria-hidden
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-navy-900">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600">{body}</p>
                <a
                  href={href}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-xl border border-navy-200 bg-cream-50 px-4 py-3 text-center text-sm font-semibold text-navy-900 transition-colors hover:bg-cream-100"
                >
                  {btnLabel}
                </a>
                {note ? <p className="mt-3 text-xs text-navy-400">{note}</p> : null}
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          className="mt-10 rounded-xl border border-navy-100 bg-white/80 px-4 py-3 text-center text-sm text-navy-600"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px 0px' }}
          transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          Typical pickup time: 20–30 minutes after order
        </motion.div>

        <motion.div
          className="mt-8 flex justify-center"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <a
            href="tel:+212664641108"
            className="inline-flex items-center justify-center rounded-xl bg-gold-500 px-8 py-3 font-semibold text-navy-900 shadow-md transition-colors hover:bg-gold-400"
          >
            Call for Takeaway
          </a>
        </motion.div>
      </div>
    </motion.section>
  )
}
