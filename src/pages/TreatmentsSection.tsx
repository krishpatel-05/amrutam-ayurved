import { TREATMENTS } from '../data/constants'
import { TreatmentCard } from '../components/cards/TreatmentCard'
import { SectionHeading } from '../components/ui/SectionHeading'

export function TreatmentsSection() {
  return (
    <section id="treatments" className="py-20 md:py-28 bg-gradient-to-b from-cream to-cream-dark/50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          titleGu="અમારી સારવાર"
          titleEn="Our Treatments"
          subtitle="વિઝિટિંગ કાર્ડ પર આવેલ તમામ મુખ્ય સારવાર — પ્રાકૃતિક અને અસરકારક"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
          {TREATMENTS.map((t, i) => (
            <TreatmentCard
              key={t.id}
              title={t.title}
              desc={t.desc}
              icon={t.icon}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
