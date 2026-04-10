import { MaterialIcon } from '../components/MaterialIcon'
import { SectionContainer } from '../components/SectionContainer'
import { problemIntro, problemItems } from '../data/landing'

export function ProblemSection() {
  return (
    <section className="bg-surface-container-low py-24 md:py-40" aria-labelledby="problem-heading">
      <SectionContainer>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="py-4 md:col-span-1">
            <h2
              id="problem-heading"
              className="mb-6 font-headline text-3xl font-bold text-on-surface"
            >
              {problemIntro.title}
            </h2>
            <p className="text-on-surface-variant">{problemIntro.description}</p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:col-span-2">
            {problemItems.map((item) => (
              <article
                key={item.title}
                className="group rounded-xl border border-outline-variant/10 bg-surface-container p-8 transition-colors hover:border-primary/30"
              >
                <MaterialIcon name={item.icon} className={`mb-4 text-3xl ${item.iconClass}`} />
                <h3 className="mb-3 text-xl font-bold text-on-surface">{item.title}</h3>
                <p className="text-sm text-on-surface-variant">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </SectionContainer>
    </section>
  )
}
