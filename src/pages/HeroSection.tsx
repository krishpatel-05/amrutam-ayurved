import { motion } from 'framer-motion'
import { Calendar, Phone, Sparkles } from 'lucide-react'
import { CLINIC_NAME_EN, CLINIC_NAME_GU, PHONE } from '../data/constants'
import { GlowButton } from '../components/ui/GlowButton'

export function HeroSection() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream-dark to-cream" />
      <div className="absolute inset-0 herb-pattern" />
      <div className="absolute inset-0 bg-gradient-to-t from-brown/40 via-brown/10 to-transparent" />

      {/* Decorative herbs */}
      <motion.div
        className="absolute top-20 left-[-5%] text-8xl md:text-[12rem] opacity-[0.07] select-none pointer-events-none"
        animate={{ rotate: [0, 5, 0], y: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        🌿
      </motion.div>
      <motion.div
        className="absolute bottom-10 right-[-3%] text-7xl md:text-[10rem] opacity-[0.06] select-none pointer-events-none"
        animate={{ rotate: [0, -8, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      >
        🍃
      </motion.div>

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute w-2 h-2 rounded-full bg-gold/30"
          style={{ left: `${15 + i * 14}%`, top: `${20 + (i % 3) * 25}%` }}
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-herb mb-6"
            >
              <Sparkles className="w-4 h-4 text-gold" />
              <span>પ્રામાણિક આયુર્વેદ • જામજોધપુર</span>
            </motion.div>

            <motion.h1
              className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-brown leading-[1.15]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8 }}
            >
              {CLINIC_NAME_GU}
            </motion.h1>

            <motion.p
              className="text-saffron text-sm md:text-base mt-2 font-medium tracking-wide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {CLINIC_NAME_EN}
            </motion.p>

            <motion.p
              className="mt-6 text-lg md:text-xl text-brown-light/90 leading-relaxed max-w-xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
            >
              દરેક રોગની જડમૂળીથી આયુર્વેદ દ્વારા સારવાર
            </motion.p>

            <motion.div
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <GlowButton onClick={scrollToContact}>
                <Calendar className="w-5 h-5" />
                Appointment Book કરો
              </GlowButton>
              <GlowButton href={`tel:${PHONE}`} variant="phone">
                <Phone className="w-5 h-5" />
                {PHONE}
              </GlowButton>
            </motion.div>
          </div>

          {/* Doctor + Logo */}
          <motion.div
            className="order-1 lg:order-2 relative flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div className="relative w-full max-w-md">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-gold/30 to-saffron/20 blur-2xl scale-95 animate-float" />

              <div className="relative rounded-[2rem] overflow-hidden border-2 border-gold/30 shadow-2xl">
                <div className="aspect-[4/5] bg-gradient-to-br from-cream-dark via-brown/20 to-herb/30 flex flex-col items-center justify-center p-8">
                  {/* Logo placeholder */}
                  <div className="absolute top-6 right-6 w-16 h-16 rounded-full glass flex items-center justify-center border border-gold/40 shadow-lg">
                    <span className="text-2xl font-bold text-brown">અમૃતમ</span>
                  </div>

                  {/* Doctor placeholder */}
                  <div className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-gradient-to-br from-brown/30 to-herb/40 border-4 border-gold/50 flex items-center justify-center mb-4 shadow-inner">
                    <span className="text-6xl">👨‍⚕️</span>
                  </div>
                  <p className="text-brown font-semibold text-center">ડૉ. નીલ આર. ઘેટિયા</p>
                  <p className="text-sm text-brown-light/70 mt-1">BAMS • CCPT</p>
                  <p className="text-xs text-herb mt-3 px-4 py-1 rounded-full bg-herb/10">
                    Doctor Photo Placeholder
                  </p>
                </div>
              </div>

              {/* Badge */}
              <motion.div
                className="absolute -bottom-4 -left-4 md:left-4 glass rounded-2xl px-4 py-3 shadow-xl border border-gold/20"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <p className="text-2xl font-bold text-gold font-[family-name:var(--font-display)]">15+</p>
                <p className="text-xs text-brown">વર્ષ અનુભવ</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
