import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CLINIC_NAME_GU, NAV_LINKS, PHONE } from '../../data/constants'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const scrollTo = (id: string) => {
    setMobileOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass shadow-md py-2' : 'bg-transparent py-4'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          <button
            type="button"
            onClick={() => scrollTo('home')}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-gold to-saffron flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <span className="text-brown font-bold text-lg">અ</span>
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-brown font-semibold text-sm md:text-base leading-tight">
                અમૃતમ આયુર્વેદ
              </p>
              <p className="text-[10px] md:text-xs text-herb tracking-wide">
                Panchkarma Chikitsalay
              </p>
            </div>
          </button>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className="px-3 py-2 text-sm text-brown hover:text-saffron transition-colors rounded-lg hover:bg-gold/5"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${PHONE}`}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-herb/10 text-herb hover:bg-herb hover:text-cream transition-all text-sm font-medium"
            >
              <Phone className="w-4 h-4" />
              {PHONE}
            </a>
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="hidden sm:inline-flex px-4 py-2 rounded-full shimmer-btn text-brown text-sm font-semibold pulse-glow"
            >
              Appointment
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg text-brown hover:bg-gold/10"
              aria-label="Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-brown/60 z-[60] lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 bottom-0 w-[min(320px,85vw)] z-[70] glass shadow-2xl lg:hidden flex flex-col"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            >
              <div className="flex items-center justify-between p-4 border-b border-gold/20">
                <p className="font-semibold text-brown text-sm">{CLINIC_NAME_GU}</p>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-brown"
                  aria-label="Close"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto py-4">
                {NAV_LINKS.map((link, i) => (
                  <motion.button
                    key={link.id}
                    type="button"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => scrollTo(link.id)}
                    className="w-full text-left px-6 py-3.5 text-brown hover:bg-gold/10 flex justify-between items-center"
                  >
                    <span>{link.label}</span>
                    <span className="text-xs text-brown-light/50">{link.labelEn}</span>
                  </motion.button>
                ))}
              </div>
              <div className="p-4 border-t border-gold/20 space-y-3">
                <a
                  href={`tel:${PHONE}`}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-herb text-cream font-medium"
                >
                  <Phone className="w-4 h-4" />
                  {PHONE}
                </a>
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="w-full py-3 rounded-full shimmer-btn text-brown font-semibold"
                >
                  Appointment Book કરો
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
