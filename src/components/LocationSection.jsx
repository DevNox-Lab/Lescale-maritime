import { motion } from 'framer-motion'
import { ExternalLink, MapPin, Phone } from 'lucide-react'

const MAPS_URL =
  'https://www.google.com/maps/place/L%27escale+Maritime/data=!4m7!3m6!1s0xda04509c3b37423:0x22f3c8ddf603fe7e!8m2!3d33.8999427!4d-5.541845!16s%2Fg%2F11qnb7cvlv'

const INSTAGRAM = [
  {
    handle: '@escalemaritime.2',
    href: 'https://www.instagram.com/escalemaritime.2/',
  },
  {
    handle: '@escale.maritime.officiel1',
    href: 'https://www.instagram.com/escale.maritime.officiel1',
  },
]

const DAYS_ORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const HOURS = {
  Monday: '11 AM – 10 PM',
  Tuesday: '11 AM – 10 PM',
  Wednesday: '11 AM – 10 PM',
  Thursday: '11 AM – 10 PM',
  Friday: 'Closed',
  Saturday: '11 AM – 10 PM',
  Sunday: '11 AM – 10 PM',
}

export default function LocationSection() {
  return (
    <section id="location" className="scroll-mt-24 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <span className="mb-6 inline-flex items-center rounded-full border border-navy-200 bg-white px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-wider text-navy-700">
              Find Us
            </span>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-navy-900 md:text-4xl">
              Visit L&apos;escale Maritime
            </h2>

            <ul className="mt-8 space-y-5 font-body text-navy-800">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" aria-hidden />
                <span>Rue Abdelmoumen El Mouahadi, Meknès, Morocco</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" aria-hidden />
                <a href="tel:+212664641108" className="font-medium text-navy-900 underline-offset-2 hover:underline">
                  +212 6 64 64 11 08
                </a>
              </li>
            </ul>

            <div className="mt-6 space-y-2">
              <p className="text-sm font-semibold text-navy-700">Instagram</p>
              <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
                {INSTAGRAM.map(({ handle, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-ocean-700 underline-offset-2 hover:underline"
                    >
                      <ExternalLink className="h-4 w-4 shrink-0 text-navy-600" aria-hidden />
                      {handle}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-navy-400">Opening hours</p>
              <div className="overflow-hidden rounded-xl border border-navy-100">
                <table className="w-full border-collapse text-left text-sm">
                  <tbody>
                    {DAYS_ORDER.map((day) => {
                      const hours = HOURS[day]
                      const closed = hours === 'Closed'
                      return (
                        <tr
                          key={day}
                          className={`border-b border-navy-100 last:border-b-0 ${closed ? 'bg-amber-50' : 'bg-white'}`}
                        >
                          <th scope="row" className="w-36 px-4 py-3 font-semibold text-navy-900">
                            {day}
                          </th>
                          <td
                            className={`px-4 py-3 font-medium ${closed ? 'text-amber-800' : 'text-navy-700'}`}
                          >
                            {hours}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col gap-4"
          >
            <div className="overflow-hidden rounded-2xl border border-navy-100">
              <iframe
                title="L'escale Maritime location on Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d826.8!2d-5.541845!3d33.8999427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda04509c3b37423%3A0x22f3c8ddf603fe7e!2sL&#39;escale%20Maritime!5e0!3m2!1sen!2sma!4v1700000000000!5m2!1sen!2sma"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '300px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[4/3] w-full"
              />
            </div>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full rounded-xl bg-gold-500 py-3 text-center text-sm font-semibold text-navy-900 transition hover:bg-gold-400"
            >
              Open in Google Maps
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full rounded-xl bg-gold-500 py-3 text-center text-sm font-semibold text-navy-900 transition hover:bg-gold-400"
            >
              Get Directions
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
