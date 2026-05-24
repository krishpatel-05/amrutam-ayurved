import { motion } from 'framer-motion'
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  ADDRESS_EN,
  ADDRESS_GU,
  PHONE,
  PHONE_DISPLAY,
  WHATSAPP_URL,
} from '../data/constants'
import { GlowButton } from '../components/ui/GlowButton'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { SectionHeading } from '../components/ui/SectionHeading'

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const data = new FormData(form)
    const name = data.get('name') as string
    const phone = data.get('phone') as string
    const message = data.get('message') as string
    const text = encodeURIComponent(
      `નમસ્કાર, મારું નામ ${name} છે.\nફોન: ${phone}\n${message}`,
    )
    window.open(`${WHATSAPP_URL}?text=${text}`, '_blank')
    setSubmitted(true)
    form.reset()
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="contact" className="py-20 md:py-28 relative herb-pattern">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          titleGu="સંપર્ક કરો"
          titleEn="Contact Us"
          subtitle="અપોઇન્ટમેન્ટ માટે કૉલ કરો અથવા ફોર્મ ભરો"
        />

        <div className="grid lg:grid-cols-2 gap-10">
          <ScrollReveal direction="left">
            <div className="space-y-6">
              <div className="glass rounded-2xl p-6 flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-herb/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-herb" />
                </div>
                <div>
                  <p className="font-semibold text-brown">સરનામું</p>
                  <p className="text-brown-light/80 mt-1">{ADDRESS_GU}</p>
                  <p className="text-sm text-brown-light/60 mt-1">{ADDRESS_EN}</p>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="font-semibold text-brown">ફોન</p>
                  <a
                    href={`tel:${PHONE}`}
                    className="text-saffron font-medium text-lg hover:underline mt-1 block"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-saffron/10 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-saffron" />
                </div>
                <div>
                  <p className="font-semibold text-brown">સમય</p>
                  <p className="text-brown-light/80 mt-1">સવારે 9:00 — સાંજે 8:00</p>
                  <p className="text-sm text-brown-light/60">રવિવાર: સવારે 9:00 — બપોરે 1:00</p>
                </div>
              </div>

              <GlowButton href={WHATSAPP_URL} variant="phone" className="w-full sm:w-auto">
                <MessageCircle className="w-5 h-5" />
                WhatsApp પર સંપર્ક
              </GlowButton>

              {/* Maps placeholder */}
              <div className="rounded-2xl overflow-hidden border border-gold/20 shadow-lg aspect-video bg-gradient-to-br from-herb/20 to-brown/10 flex flex-col items-center justify-center relative">
                <MapPin className="w-12 h-12 text-herb/50 mb-2" />
                <p className="text-brown font-medium">Google Maps Embed</p>
                <p className="text-sm text-brown-light/60 mt-1 px-4 text-center">{ADDRESS_GU}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_GU)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 text-sm text-saffron hover:underline"
                >
                  Maps માં ખોલો →
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.15}>
            <form
              onSubmit={handleSubmit}
              className="glass rounded-3xl p-8 shadow-xl border border-gold/10"
            >
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-brown font-semibold mb-6 flex items-center gap-2">
                <Mail className="w-6 h-6 text-gold" />
                અપોઇન્ટમેન્ટ ફોર્મ
              </h3>

              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-brown mb-1.5">
                    નામ *
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gold/20 bg-cream/80 focus:outline-none focus:ring-2 focus:ring-gold/40 text-brown"
                    placeholder="તમારું નામ"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-brown mb-1.5">
                    ફોન નંબર *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gold/20 bg-cream/80 focus:outline-none focus:ring-2 focus:ring-gold/40 text-brown"
                    placeholder="9XXXXXXXXX"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-brown mb-1.5">
                    સંદેશ / તકલીફ
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gold/20 bg-cream/80 focus:outline-none focus:ring-2 focus:ring-gold/40 text-brown resize-none"
                    placeholder="તમારી તકલીફ અથવા અપોઇન્ટમેન્ટ વિગત..."
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                className="mt-6 w-full flex items-center justify-center gap-2 py-4 rounded-full shimmer-btn text-brown font-semibold pulse-glow"
                whileTap={{ scale: 0.98 }}
              >
                <Send className="w-5 h-5" />
                WhatsApp દ્વારા મોકલો
              </motion.button>

              {submitted && (
                <motion.p
                  className="mt-4 text-center text-herb text-sm font-medium"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  ✓ WhatsApp ખુલશે — સંદેશ મોકલો
                </motion.p>
              )}
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
