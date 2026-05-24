import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { WHATSAPP_URL } from '../../data/constants'

export function WhatsAppFloat() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 260 }}
      whileHover={{ boxShadow: '0 0 30px rgba(37, 211, 102, 0.6)' }}
      aria-label="WhatsApp"
    >
      <MessageCircle className="w-7 h-7 md:w-8 md:h-8 fill-current" />
      <span className="absolute -top-1 -right-1 w-4 h-4 bg-saffron rounded-full animate-pulse" />
    </motion.a>
  )
}
