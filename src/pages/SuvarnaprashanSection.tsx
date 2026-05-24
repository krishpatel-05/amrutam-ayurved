import { motion } from 'framer-motion'
import { Baby, Calendar, Star } from 'lucide-react'
import { SUVRAN_BENEFITS } from '../data/constants'
import { GlowButton } from '../components/ui/GlowButton'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { WHATSAPP_URL } from '../data/constants'

export function SuvarnaprashanSection() {
  return (
    <section
      id="suvarnaprashan"
      className="py-20 md:py-28 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-brown via-brown-light to-brown" />
      <div className="absolute inset-0 opacity-20 herb-pattern" />

      {/* Ornamental border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <ScrollReveal className="text-center mb-12">
          <motion.span
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gold/50 text-gold text-sm font-semibold pulse-glow mb-6"
            animate={{ boxShadow: ['0 0 20px rgba(201,162,39,0.3)', '0 0 40px rgba(224,120,50,0.4)', '0 0 20px rgba(201,162,39,0.3)'] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            <Star className="w-4 h-4 fill-gold" />
            દર પુષ્ય નક્ષત્રે ઉપલબ્ધ
          </motion.span>
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl text-cream font-semibold">
            સુવર્ણપ્રાશન સંસ્કાર
          </h2>
          <p className="text-gold/90 mt-2 text-lg">Suvarnaprashan — Sacred Ayurvedic Ritual for Children</p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="absolute -inset-6 rounded-full bg-gold/20 blur-3xl" />
              <div className="relative aspect-square max-w-md mx-auto rounded-[2rem] overflow-hidden border-2 border-gold/40 shadow-2xl bg-gradient-to-br from-saffron/30 to-herb/20 flex items-center justify-center">
                <Baby className="w-32 h-32 text-gold/60" strokeWidth={0.5} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[10rem] opacity-40">👶</span>
                </div>
                <p className="absolute bottom-4 text-cream/60 text-sm">Baby Image Placeholder</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.15}>
            <div className="glass-dark rounded-3xl p-8 md:p-10 text-cream">
              <h3 className="text-xl font-semibold text-gold mb-6 flex items-center gap-2">
                <Star className="w-5 h-5" />
                ફાયદાઓ
              </h3>
              <ul className="space-y-4">
                {SUVRAN_BENEFITS.map((benefit, i) => (
                  <motion.li
                    key={benefit}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <span className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center text-gold text-xs shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span className="text-cream/90">{benefit}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 p-5 rounded-2xl border border-gold/25 bg-gold/5">
                <div className="flex items-center gap-2 text-gold mb-2">
                  <Calendar className="w-5 h-5" />
                  <span className="font-semibold">પુષ્ય નક્ષત્ર</span>
                </div>
                <p className="text-sm text-cream/75 leading-relaxed">
                  પુષ્ય નક્ષત્ર શુભ મુહૂર્તમાં સુવર્ણપ્રાશન કરવાથી બાળકને મહત્તમ
                  આયુર્વેદિક લાભ મળે છે. અમૃતમ ક્લિનિક પર દર પુષ્ય નક્ષત્રે આ સેવા
                  ઉપલબ્ધ છે — પહેલેથી અપોઇન્ટમેન્ટ લેવી જરૂરી.
                </p>
              </div>

              <div className="mt-8">
                <GlowButton href={WHATSAPP_URL}>
                  WhatsApp પર બુક કરો
                </GlowButton>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
