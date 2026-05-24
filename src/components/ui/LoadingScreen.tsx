import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { CLINIC_NAME_GU } from '../../data/constants'

export function LoadingScreen() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 1800)
    return () => clearTimeout(t)
  }, [])

  if (!visible) return null

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brown"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: 0.6, times: [0, 0.7, 1], delay: 1.2 }}
    >
      <motion.div
        className="w-20 h-20 rounded-full border-2 border-gold flex items-center justify-center mb-6"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      >
        <span className="text-3xl">🌿</span>
      </motion.div>
      <motion.p
        className="text-cream text-lg md:text-xl font-medium text-center px-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {CLINIC_NAME_GU}
      </motion.p>
      <motion.div
        className="mt-4 h-1 w-32 rounded-full bg-cream/20 overflow-hidden"
      >
        <motion.div
          className="h-full bg-gold rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
        />
      </motion.div>
    </motion.div>
  )
}
