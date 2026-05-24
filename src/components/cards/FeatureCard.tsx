import { motion } from 'framer-motion'
import { DynamicIcon } from '../ui/IconMap'

interface FeatureCardProps {
  titleGu: string
  titleEn: string
  desc: string
  icon: string
  index: number
}

export function FeatureCard({
  titleGu,
  titleEn,
  desc,
  icon,
  index,
}: FeatureCardProps) {
  return (
    <motion.div
      className="rounded-2xl p-6 bg-cream border border-gold/15 shadow-sm hover:shadow-xl hover:border-gold/30 transition-all duration-400 group"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4 }}
    >
      <motion.div
        className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brown to-brown-light flex items-center justify-center text-gold mb-4"
        whileHover={{ rotate: [0, -5, 5, 0] }}
        transition={{ duration: 0.4 }}
      >
        <DynamicIcon name={icon} className="w-7 h-7" />
      </motion.div>
      <h3 className="font-semibold text-brown text-lg">{titleGu}</h3>
      <p className="text-xs text-saffron mt-0.5 mb-2">{titleEn}</p>
      <p className="text-sm text-brown-light/75">{desc}</p>
    </motion.div>
  )
}
