import { motion } from 'framer-motion'
import { Award, GraduationCap, Stethoscope } from 'lucide-react'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { SectionHeading } from '../components/ui/SectionHeading'

const SPECIALIZATIONS = [
  'આયુર્વેદ નિષ્ણાત',
  'પંચકર્મ સ્પેશ્યલિસ્ટ',
  'શલ્ય તંત્ર',
  'બાળરોગ વિશેષજ્ઞ',
]

export function DoctorSection() {
  return (
    <section id="doctor" className="py-20 md:py-28 relative herb-pattern">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          titleGu="ડૉક્ટર વિશે"
          titleEn="Our Doctor"
          subtitle="અનુભવી અને સહાનુભૂતિપૂર્ણ આયુર્વેદિક ચિકિત્સક"
        />

        <div className="grid lg:grid-cols-5 gap-10 items-center">
          <ScrollReveal className="lg:col-span-2" direction="left">
            <div className="relative mx-auto max-w-sm">
              <div className="absolute -inset-4 bg-gradient-to-br from-gold/20 to-herb/20 rounded-3xl blur-xl" />
              <div className="relative aspect-square rounded-3xl overflow-hidden border-2 border-gold/30 shadow-2xl bg-gradient-to-br from-cream-dark to-brown/10 flex items-center justify-center">
                <span className="text-[8rem] opacity-80">👨‍⚕️</span>
                <div className="absolute bottom-0 inset-x-0 glass-dark p-4 text-center">
                  <p className="text-cream text-sm">Professional Photo</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-3" direction="right" delay={0.15}>
            <div className="glass rounded-3xl p-8 md:p-10 shadow-xl border border-gold/10">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-herb/10 text-herb text-xs font-medium">
                  Ayurveda Expert
                </span>
                <span className="px-3 py-1 rounded-full bg-saffron/10 text-saffron text-xs font-medium">
                  Panchkarma Specialist
                </span>
              </div>

              <h3 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl text-brown font-semibold">
                ડૉ. નીલ આર. ઘેટિયા
              </h3>
              <p className="text-saffron mt-1 font-medium">Dr. Neel R. Ghetiya</p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3">
                  <GraduationCap className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-brown">BAMS (Nadiad)</p>
                    <p className="text-sm text-brown-light/70">બैचલર ઓફ આયુર્વેદિક મેડિસિન એન્ડ સર્જરી</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-brown">CCPT (Mah)</p>
                    <p className="text-sm text-brown-light/70">સર્ટિફાઇડ પંચકર્મ થેરાપી</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Stethoscope className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-brown">15+ વર્ષ ક્લિનિકલ અનુભવ</p>
                    <p className="text-sm text-brown-light/70">Experience placeholder — અપડેટ કરવા માટે</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <p className="text-sm font-medium text-brown mb-3">વિશેષતા</p>
                <div className="flex flex-wrap gap-2">
                  {SPECIALIZATIONS.map((s, i) => (
                    <motion.span
                      key={s}
                      className="px-4 py-2 rounded-xl bg-brown/5 text-brown text-sm border border-gold/15"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
              </div>

              <p className="mt-8 text-brown-light/80 leading-relaxed text-sm md:text-base">
                દરેક દર્દીને વ્યક્તિગત ધ્યાનથી જડમૂળીથી સારવાર. પંચકર્મ, ઔષધિ અને
                આહાર-વિહાર સલાહ દ્વારા સંપૂર્ણ આરોગ્ય પુનઃસ્થાપન.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
