import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Clock, Phone, Sunset, Users } from 'lucide-react'

const INPUT_CLASS =
  'w-full border border-navy-200 rounded-xl px-4 py-3 text-navy-900 placeholder:text-navy-400 bg-white focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none transition-colors'

function formatTime12(h, m) {
  const period = h >= 12 ? 'PM' : 'AM'
  let h12 = h % 12
  if (h12 === 0) h12 = 12
  return `${h12}:${String(m).padStart(2, '0')} ${period}`
}

function buildTimeSlots() {
  const slots = []
  const start = 11 * 60
  const end = 21 * 60 + 30
  for (let mins = start; mins <= end; mins += 30) {
    const h = Math.floor(mins / 60)
    const m = mins % 60
    slots.push(formatTime12(h, m))
  }
  return slots
}

const TIME_OPTIONS = buildTimeSlots()
const GUEST_OPTIONS = Array.from({ length: 12 }, (_, i) => i + 1)

const INFO_CARDS = [
  {
    icon: Clock,
    text: 'Open 11 AM – 10 PM (Closed Friday)',
  },
  {
    icon: Users,
    text: 'Solo, couples, families & groups welcome',
  },
  {
    icon: Sunset,
    text: 'Rooftop & indoor seating available',
  },
  {
    icon: Phone,
    text: 'Call +212 6 64 64 11 08 for immediate booking',
  },
]

const initialForm = {
  fullName: '',
  phone: '',
  date: '',
  time: '',
  guests: '2',
  seating: 'Rooftop seating',
  occasion: 'Dinner',
  specialRequest: '',
}

export default function ReservationSection() {
  const timeOptions = useMemo(() => TIME_OPTIONS, [])
  const [form, setForm] = useState(initialForm)
  const [showToast, setShowToast] = useState(false)

  useEffect(() => {
    if (!showToast) return undefined
    const t = setTimeout(() => setShowToast(false), 5200)
    return () => clearTimeout(t)
  }, [showToast])

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setShowToast(true)
  }

  return (
    <section
      id="reservations"
      className="relative overflow-hidden bg-cream-50 px-5 py-16 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-14 lg:items-start">
          <div className="space-y-8">
            <div>
              <span className="inline-flex items-center rounded-full border border-navy-200 bg-white px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-wider text-navy-700">
                Reserve Your Table
              </span>
              <h2 className="mt-4 font-heading text-3xl tracking-tight text-navy-900 sm:text-4xl lg:text-[2.65rem] lg:leading-tight">
                Book Your Fine Dining Experience
              </h2>
              <p className="mt-4 max-w-lg font-body text-base leading-relaxed text-navy-600">
                Peak dining demand runs from 12 PM to 9 PM — reserve ahead for
                the best rooftop or dinner seating.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl shadow-md">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80&auto=format&fit=crop"
                alt="Elegant restaurant interior with warm ambient lighting"
                className="h-48 w-full object-cover sm:h-56"
                loading="lazy"
              />
            </div>

            <ul className="space-y-4">
              {INFO_CARDS.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex gap-4 rounded-2xl border border-cream-300/60 bg-white/70 p-4 shadow-sm backdrop-blur-sm"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900/5 text-navy-800">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-body text-sm leading-relaxed text-navy-700 sm:text-[15px]">
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:sticky lg:top-28">
            <div className="rounded-2xl bg-white p-8 shadow-lg">
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label
                    htmlFor="res-full-name"
                    className="mb-1.5 block font-body text-sm font-medium text-navy-800"
                  >
                    Full Name
                  </label>
                  <input
                    id="res-full-name"
                    type="text"
                    autoComplete="name"
                    className={INPUT_CLASS}
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                  />
                </div>
                <div>
                  <label
                    htmlFor="res-phone"
                    className="mb-1.5 block font-body text-sm font-medium text-navy-800"
                  >
                    Phone Number
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    autoComplete="tel"
                    className={INPUT_CLASS}
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                  />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="mb-1.5 block font-body text-sm font-medium text-navy-800"
                    >
                      Date
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      className={INPUT_CLASS}
                      value={form.date}
                      onChange={(e) => handleChange('date', e.target.value)}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="res-time"
                      className="mb-1.5 block font-body text-sm font-medium text-navy-800"
                    >
                      Time
                    </label>
                    <select
                      id="res-time"
                      className={INPUT_CLASS}
                      value={form.time}
                      onChange={(e) => handleChange('time', e.target.value)}
                      required
                    >
                      <option value="" disabled>
                        Select a time
                      </option>
                      {timeOptions.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="res-guests"
                      className="mb-1.5 block font-body text-sm font-medium text-navy-800"
                    >
                      Number of Guests
                    </label>
                    <select
                      id="res-guests"
                      className={INPUT_CLASS}
                      value={form.guests}
                      onChange={(e) => handleChange('guests', e.target.value)}
                    >
                      {GUEST_OPTIONS.map((n) => (
                        <option key={n} value={String(n)}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="res-seating"
                      className="mb-1.5 block font-body text-sm font-medium text-navy-800"
                    >
                      Seating Preference
                    </label>
                    <select
                      id="res-seating"
                      className={INPUT_CLASS}
                      value={form.seating}
                      onChange={(e) => handleChange('seating', e.target.value)}
                    >
                      <option>Rooftop seating</option>
                      <option>Indoor table</option>
                      <option>Outdoor seating</option>
                      <option>Quiet table</option>
                      <option>Group table</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="res-occasion"
                    className="mb-1.5 block font-body text-sm font-medium text-navy-800"
                  >
                    Occasion
                  </label>
                  <select
                    id="res-occasion"
                    className={INPUT_CLASS}
                    value={form.occasion}
                    onChange={(e) => handleChange('occasion', e.target.value)}
                  >
                    <option>Lunch</option>
                    <option>Dinner</option>
                    <option>Cocktail evening</option>
                    <option>Family meal</option>
                    <option>Tourist visit</option>
                    <option>Group dinner</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="res-special"
                    className="mb-1.5 block font-body text-sm font-medium text-navy-800"
                  >
                    Special Request
                  </label>
                  <textarea
                    id="res-special"
                    rows={4}
                    className={`${INPUT_CLASS} resize-y min-h-[100px]`}
                    value={form.specialRequest}
                    onChange={(e) =>
                      handleChange('specialRequest', e.target.value)
                    }
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-gold-500 py-3 font-body font-semibold text-navy-900 transition hover:bg-gold-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600"
                >
                  Confirm Reservation
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showToast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 12, x: '-50%' }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed bottom-6 left-1/2 z-50 max-w-md rounded-xl border border-navy-200 bg-white px-5 py-4 font-body text-sm text-navy-800 shadow-xl"
          >
            Thank you! Your reservation request has been received. We&apos;ll
            confirm shortly.
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
