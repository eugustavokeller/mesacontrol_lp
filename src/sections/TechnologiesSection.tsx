import { SectionContainer } from '../components/SectionContainer'
import { TechBadge } from '../components/TechBadge'
import { media, technologies } from '../data/landing'

export function TechnologiesSection() {
  return (
    <section className="bg-surface-container-low py-24" aria-labelledby="tech-heading">
      <SectionContainer>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
              {technologies.eyebrow}
            </p>
            <h2
              id="tech-heading"
              className="mb-5 font-headline text-4xl font-extrabold tracking-tight text-on-surface"
            >
              {technologies.title}
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-on-surface-variant">
              {technologies.description}
            </p>

            <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {technologies.items.map((t) => (
                <TechBadge key={t.label} label={t.label} description={t.description} />
              ))}
            </ul>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-outline-variant/20 bg-surface-container p-6 shadow-2xl md:p-10">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-[90px]" />

            <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <figure className="overflow-hidden rounded-2xl border border-outline-variant/20 bg-surface-container-high">
                <img
                  src={media.products}
                  alt="Catálogo de produtos do Obsidian POS."
                  width={900}
                  height={700}
                  className="h-full w-full object-cover opacity-95 transition-transform duration-700 hover:scale-[1.02]"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-outline-variant/20 bg-surface-container-high">
                <img
                  src={media.settings}
                  alt="Tela de configurações e impressoras do Obsidian POS."
                  width={900}
                  height={700}
                  className="h-full w-full object-cover opacity-95 transition-transform duration-700 hover:scale-[1.02]"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </div>

            <div className="relative z-10 mt-6 rounded-2xl border border-outline-variant/15 bg-surface-container-high p-5">
              <p className="text-sm font-medium text-on-surface">
                Offline-first de verdade: dados no dispositivo, sync em background e UI sempre rápida.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-on-surface-variant">
                Pronto para operar em tablets, celulares e desktops — sem depender de conexão perfeita.
              </p>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  )
}

