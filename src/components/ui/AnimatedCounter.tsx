import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

interface AnimatedCounterProps {
  value: number
  suffix?: string
  labelGu: string
  labelEn: string
}

export function AnimatedCounter({
  value,
  suffix = '',
  labelGu,
  labelEn,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!isInView) return

    const duration = 2000
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [isInView, value])

  return (
    <div ref={ref} className="text-center">
      <motion.span
        className="block font-[family-name:var(--font-display)] text-4xl md:text-5xl font-bold text-gold"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
      >
        {display.toLocaleString('en-IN')}
        {suffix}
      </motion.span>
      <p className="mt-2 text-brown font-medium">{labelGu}</p>
      <p className="text-xs text-brown-light/60 uppercase tracking-wider">{labelEn}</p>
    </div>
  )
}
