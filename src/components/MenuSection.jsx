import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { menuItems } from '../data/businessData'

const CATEGORIES = [
  'Starters',
  'Seafood',
  'Moroccan Plates',
  'Grill',
  'Small Plates',
  'Cocktails',
  'Coffee',
  'Desserts',
  'Takeaway',
  'Late Night',
]

const LABEL_BADGE = {
  Signature: 'bg-gold-500/20 text-gold-700',
  Seafood: 'bg-ocean-500/20 text-ocean-700',
  Popular: 'bg-green-500/20 text-green-700',
  Rooftop: 'bg-purple-500/20 text-purple-700',
  Cocktail: 'bg-pink-500/20 text-pink-700',
  Takeaway: 'bg-amber-500/20 text-amber-700',
  Dessert: 'bg-rose-500/20 text-rose-700',
}

function labelBadgeClass(label) {
  return LABEL_BADGE[label] ?? 'bg-navy-500/20 text-navy-700'
}

export default function MenuSection() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return menuItems.filter((item) => {
      const catOk =
        activeCategory === 'All' || item.category === activeCategory
      if (!catOk) return false
      if (!q) return true
      const inName = item.name.toLowerCase().includes(q)
      const inDesc = item.description?.toLowerCase().includes(q)
      return inName || inDesc
    })
  }, [query, activeCategory])

  const tabs = useMemo(() => ['All', ...CATEGORIES], [])

  return (
    <section id="menu" className="bg-white px-5 py-16 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center sm:text-left">
          <span className="inline-flex items-center rounded-full border border-navy-200 bg-cream-50 px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-wider text-navy-700">
            Our Menu
          </span>
          <h2 className="mt-4 font-heading text-3xl tracking-tight text-navy-900 sm:text-4xl lg:text-[2.65rem] lg:leading-tight">
            A Maritime Culinary Journey
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-base leading-relaxed text-navy-600 sm:mx-0">
            From fresh seafood to Moroccan classics, rooftop cocktails to
            decadent desserts
          </p>
        </div>

        <div className="mt-10 space-y-6">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-400"
              aria-hidden
            />
            <input
              type="search"
              placeholder="Search our menu..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl border border-navy-200 bg-cream-50/40 py-3.5 pl-12 pr-4 font-body text-navy-900 placeholder:text-navy-400 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none transition-colors"
              aria-label="Search menu"
            />
          </div>

          <div className="-mx-1 overflow-x-auto pb-1">
            <div className="flex min-w-min gap-2 px-1">
              {tabs.map((tab) => {
                const active = tab === activeCategory
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveCategory(tab)}
                    className={`shrink-0 rounded-full px-4 py-2 font-body text-sm font-medium transition-colors ${
                      active
                        ? 'bg-navy-900 text-white'
                        : 'bg-navy-50 text-navy-700 hover:bg-navy-100'
                    }`}
                  >
                    {tab}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => (
              <motion.article
                key={`${item.name}-${item.category}-${item.price}-${index}`}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col overflow-hidden rounded-xl border border-cream-300/50 bg-cream-50 transition hover:shadow-md"
              >
                {item.image && (
                  <div className="relative h-40 w-full overflow-hidden bg-navy-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      loading="lazy"
                    />
                    <span
                      className={`absolute left-3 top-3 inline-flex rounded-full px-2.5 py-0.5 font-body text-xs font-semibold backdrop-blur-sm ${labelBadgeClass(item.label)}`}
                    >
                      {item.label}
                    </span>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  {!item.image && (
                    <span
                      className={`inline-flex self-start rounded-full px-2.5 py-0.5 font-body text-xs font-semibold ${labelBadgeClass(item.label)}`}
                    >
                      {item.label}
                    </span>
                  )}
                  <h3 className={`font-body text-lg font-semibold text-navy-900 ${item.image ? '' : 'mt-3'}`}>
                    {item.name}
                  </h3>
                  <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-navy-600">
                    {item.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-cream-300/40 pt-4">
                    <span className="font-body text-base font-semibold text-gold-600">
                      {item.price} MAD
                    </span>
                    <button
                      type="button"
                      className="shrink-0 rounded-lg border border-navy-200 px-3 py-1.5 font-body text-sm font-medium text-navy-700 transition hover:bg-navy-50"
                    >
                      Add to Order
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center font-body text-navy-600">
            No dishes match your search. Try another keyword or category.
          </p>
        )}
      </div>
    </section>
  )
}
