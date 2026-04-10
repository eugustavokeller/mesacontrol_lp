import { MaterialIcon } from '../components/MaterialIcon'
import { SectionContainer } from '../components/SectionContainer'
import { StarRating } from '../components/StarRating'
import { testimonials } from '../data/landing'

export function TestimonialsSection() {
  return (
    <section
      className="border-t border-outline-variant/10 bg-surface-container-low py-24"
      aria-labelledby="testimonials-heading"
    >
      <SectionContainer className="text-center">
        <h2
          id="testimonials-heading"
          className="mb-16 font-headline text-3xl font-bold text-on-surface"
        >
          Confiado por estabelecimentos de alto volume.
        </h2>
        <div className="grid grid-cols-1 gap-8 text-left md:grid-cols-3">
          {testimonials.map((t) => (
            <blockquote
              key={t.name}
              className="rounded-xl border border-outline-variant/10 bg-surface-container p-8"
            >
              <StarRating className="mb-4" />
              <p className="mb-6 italic text-on-surface">&ldquo;{t.quote}&rdquo;</p>
              <footer className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-bright">
                  <MaterialIcon name="person" className="text-sm" />
                </div>
                <div>
                  <cite className="text-sm font-bold not-italic text-on-surface">{t.name}</cite>
                  <p className="text-xs text-on-surface-variant">{t.role}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </SectionContainer>
    </section>
  )
}
