import { Facebook, Instagram, MapPin, Phone, Youtube } from 'lucide-react'
import {
  ADDRESS_GU,
  CLINIC_NAME_EN,
  CLINIC_NAME_GU,
  NAV_LINKS,
  PHONE,
  PHONE_DISPLAY,
} from '../../data/constants'

export function Footer() {
  const year = new Date().getFullYear()

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-brown text-cream/90 relative overflow-hidden">
      <div className="absolute inset-0 herb-pattern opacity-30" />
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold to-saffron flex items-center justify-center">
                <span className="text-brown font-bold text-xl">અ</span>
              </div>
              <div>
                <p className="font-semibold text-cream leading-tight">{CLINIC_NAME_GU}</p>
                <p className="text-xs text-gold/80 mt-0.5">{CLINIC_NAME_EN}</p>
              </div>
            </div>
            <p className="text-sm text-cream/60 leading-relaxed">
              પ્રામાણિક આયુર્વેદ અને પંચકર્મ — જડમૂળીથી સારવાર, પ્રાકૃતિક ઉપચાર.
            </p>
          </div>

          <div>
            <h4 className="text-gold font-semibold mb-4">ઝડપી લિંક</h4>
            <ul className="space-y-2">
              {NAV_LINKS.slice(0, 6).map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="text-sm text-cream/70 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-semibold mb-4">સંપર્ક</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2 text-cream/70">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                {ADDRESS_GU}
              </li>
              <li>
                <a
                  href={`tel:${PHONE}`}
                  className="flex gap-2 text-cream/70 hover:text-gold transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold shrink-0" />
                  {PHONE_DISPLAY}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-semibold mb-4">સોશિયલ મીડિયા</h4>
            <div className="flex gap-3">
              {[
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Youtube, label: 'Youtube' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-brown transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-cream/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-cream/50">
          <p>© {year} {CLINIC_NAME_GU}. All rights reserved.</p>
          <p>Designed with 🌿 Ayurvedic care</p>
        </div>
      </div>
    </footer>
  )
}
