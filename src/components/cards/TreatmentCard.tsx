import { motion } from 'framer-motion'
import { DynamicIcon } from '../ui/IconMap'

interface TreatmentCardProps {
  title: string
  desc: string
  icon: string
  index: number
}

export function TreatmentCard({ title, desc, icon, index }: TreatmentCardProps) {
  return (
    <motion.article
      className="group relative rounded-2xl p-6 glass overflow-hidden cursor-default"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (index % 4) * 0.08, duration: 0.5 }}
      whileHover={{ y: -6 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gold/0 to-saffron/0 group-hover:from-gold/8 group-hover:to-herb/5 transition-all duration-500 rounded-2xl" />
      <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gold/5 group-hover:bg-gold/10 transition-colors" />

      <div className="relative">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/20 to-herb/20 flex items-center justify-center text-saffron group-hover:scale-110 group-hover:text-gold transition-all duration-300 mb-4">
          <DynamicIcon name={icon} className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-semibold text-brown mb-2 group-hover:text-saffron transition-colors">
          {title}
        </h3>
        <p className="text-sm text-brown-light/75 leading-relaxed">{desc}</p>
        <div className="mt-4 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-gold to-saffron transition-all duration-500 rounded-full" />
      </div>
    </motion.article>
  )
}
