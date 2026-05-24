import { ScrollReveal } from './ScrollReveal'

interface SectionHeadingProps {
  titleGu: string
  titleEn?: string
  subtitle?: string
  align?: 'center' | 'left'
}

export function SectionHeading({
  titleGu,
  titleEn,
  subtitle,
  align = 'center',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <ScrollReveal className={`mb-12 md:mb-16 max-w-3xl ${alignClass}`}>
      {titleEn && (
        <p className="text-saffron font-medium tracking-widest uppercase text-xs md:text-sm mb-2">
          {titleEn}
        </p>
      )}
      <h2
        className="font-[family-name:var(--font-display)] text-3xl md:text-4xl lg:text-5xl text-brown font-semibold leading-tight"
      >
        {titleGu}
      </h2>
      <div
        className={`mt-4 flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}
      >
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold" />
        <span className="w-2 h-2 rotate-45 bg-gold" />
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold" />
      </div>
      {subtitle && (
        <p className="mt-4 text-brown-light/80 text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  )
}
