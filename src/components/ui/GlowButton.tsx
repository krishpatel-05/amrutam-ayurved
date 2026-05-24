import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface GlowButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'outline' | 'phone'
  className?: string
}

export function GlowButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
}: GlowButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm md:text-base transition-all duration-300'

  const variants = {
    primary:
      'shimmer-btn text-brown shadow-lg pulse-glow hover:scale-105',
    outline:
      'border-2 border-gold text-brown hover:bg-gold/10 glow-gold-hover',
    phone:
      'bg-herb text-cream hover:bg-herb-light shadow-lg hover:scale-105',
  }

  const content = (
    <motion.span
      className={`${base} ${variants[variant]} ${className}`}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.span>
  )

  if (href) {
    return (
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className="border-0 bg-transparent p-0 cursor-pointer">
      {content}
    </button>
  )
}
