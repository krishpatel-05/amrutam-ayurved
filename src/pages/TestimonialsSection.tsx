import { motion } from 'framer-motion'
import { MapPin, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { TESTIMONIALS } from '../data/constants'
import { SectionHeading } from '../components/ui/SectionHeading'

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i <= count ? 'fill-gold text-gold' : 'text-gold/20'}`}
        />
      ))}
    </div>
  )
}

export function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const doubled = [...TESTIMONIALS, ...TESTIMONIALS]

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % TESTIMONIALS.length)
    }, 4500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="testimonials" className="py-20 md:py-28 overflow-hidden bg-gradient-to-b from-cream to-cream-dark/40">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          titleGu="દર્દીઓની સમીક્ષા"
          titleEn="Patient Testimonials"
          subtitle="અમારા સંતુષ્ટ દર્દીઓના અનુભવ"
        />

        {/* Featured card */}
        <div className="relative max-w-2xl mx-auto mb-12">
          <motion.div
            key={active}
            className="glass rounded-3xl p-8 md:p-10 shadow-xl border border-gold/15 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <Stars count={TESTIMONIALS[active].rating} />
            <p className="mt-6 text-brown-light/90 text-lg leading-relaxed italic">
              &ldquo;{TESTIMONIALS[active].text}&rdquo;
            </p>
            <p className="mt-6 font-semibold text-brown">{TESTIMONIALS[active].name}</p>
            <p className="text-sm text-herb flex items-center justify-center gap-1 mt-1">
              <MapPin className="w-3 h-3" />
              {TESTIMONIALS[active].location}
            </p>
          </motion.div>

          <div className="flex justify-center gap-2 mt-6">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all ${
                  i === active ? 'w-8 bg-gold' : 'w-2 bg-gold/30'
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Auto-scrolling strip */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-r from-cream to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-l from-cream to-transparent z-10 pointer-events-none" />

          <motion.div
            className="flex gap-5 w-max"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
          >
            {doubled.map((t, i) => (
              <article
                key={`${t.name}-${i}`}
                className="w-[280px] md:w-[320px] shrink-0 rounded-2xl p-6 bg-cream border border-gold/15 shadow-sm"
              >
                <Stars count={t.rating} />
                <p className="mt-4 text-sm text-brown-light/80 line-clamp-4">{t.text}</p>
                <p className="mt-4 font-medium text-brown text-sm">{t.name}</p>
                <p className="text-xs text-herb">{t.location}</p>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
