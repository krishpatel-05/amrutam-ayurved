import { COUNTERS, WHY_US_FEATURES } from '../data/constants'
import { FeatureCard } from '../components/cards/FeatureCard'
import { AnimatedCounter } from '../components/ui/AnimatedCounter'
import { SectionHeading } from '../components/ui/SectionHeading'

export function WhyUsSection() {
  return (
    <section id="why-us" className="py-20 md:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-cream-dark/30 to-cream" />
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          titleGu="શા માટે અમૃતમ?"
          titleEn="Why Choose Us"
          subtitle="પ્રાકૃતિક, સુરક્ષિત અને જડમૂળીથી ઉપચાર — આધુનિક ક્લિનિકની ગુણવત્તા સાથે"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 py-10 rounded-3xl glass">
          {COUNTERS.map((c) => (
            <AnimatedCounter
              key={c.labelEn}
              value={c.value}
              suffix={c.suffix}
              labelGu={c.labelGu}
              labelEn={c.labelEn}
            />
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_US_FEATURES.map((f, i) => (
            <FeatureCard
              key={f.titleEn}
              titleGu={f.titleGu}
              titleEn={f.titleEn}
              desc={f.desc}
              icon={f.icon}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
