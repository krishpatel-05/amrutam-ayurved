import { motion } from 'framer-motion'
import { ImageIcon } from 'lucide-react'
import { GALLERY_ITEMS } from '../data/constants'
import { SectionHeading } from '../components/ui/SectionHeading'

const GRADIENTS = [
  'from-herb/40 to-brown/30',
  'from-gold/30 to-saffron/30',
  'from-saffron/30 to-herb/30',
  'from-brown/30 to-gold/20',
  'from-herb/30 to-gold/20',
  'from-saffron/40 to-brown/30',
]

export function GallerySection() {
  return (
    <section id="gallery" className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          titleGu="ગેલેરી"
          titleEn="Gallery"
          subtitle="ક્લિનિક, થેરાપી રૂમ, ઔષધિઓ અને સારવાર — ફોટો પ્લેસહોલ્ડર"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[140px] md:auto-rows-[180px] gap-3 md:gap-4">
          {GALLERY_ITEMS.map((item, i) => (
            <motion.div
              key={item.id}
              className={`${item.span} relative rounded-2xl overflow-hidden group cursor-pointer`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.02 }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${GRADIENTS[i % GRADIENTS.length]} flex flex-col items-center justify-center`}
              >
                <ImageIcon className="w-10 h-10 text-cream/40 group-hover:scale-110 transition-transform" />
                <p className="mt-2 text-cream font-medium">{item.label}</p>
                <p className="text-xs text-cream/60">{item.labelEn}</p>
              </div>
              <div className="absolute inset-0 bg-brown/0 group-hover:bg-brown/20 transition-colors" />
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-brown/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-cream text-xs">Photo Placeholder</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
