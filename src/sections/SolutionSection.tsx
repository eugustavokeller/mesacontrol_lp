import { MaterialIcon } from '../components/MaterialIcon'
import { SectionContainer } from '../components/SectionContainer'
import { media, solutionBlocks } from '../data/landing'

export function SolutionSection() {
  return (
    <section className="py-24 md:py-40" aria-labelledby="solution-heading">
      <SectionContainer>
        <div className="mb-20 text-center">
          <h2
            id="solution-heading"
            className="mb-6 font-headline text-4xl font-extrabold text-on-surface md:text-5xl"
          >
            Obsidian: A Solução Definitiva
          </h2>
          <p className="mx-auto max-w-2xl text-xl text-on-surface-variant">
            Uma arquitetura híbrida que combina o poder do local com a conveniência da nuvem.
          </p>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-outline-variant/20 bg-surface-container p-8 shadow-2xl md:p-16">
          <div className="flex flex-col items-center gap-12 lg:flex-row">
            <div className="space-y-8 lg:w-1/2">
              {solutionBlocks.map((block) => (
                <div key={block.title} className="flex items-start gap-6">
                  <div className={`rounded-xl p-4 ${block.iconBg}`}>
                    <MaterialIcon name={block.icon} className={`text-3xl ${block.iconClass}`} />
                  </div>
                  <div>
                    <h4 className="mb-2 text-xl font-bold text-on-surface">{block.title}</h4>
                    <p className="text-on-surface-variant">{block.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="group relative lg:w-1/2">
              <div className="signature-glow absolute inset-0 rounded-full opacity-10 blur-[80px] transition-opacity group-hover:opacity-20" />
              <img
                src={media.solutionShowcase}
                alt="Detalhe da interface do Obsidian POS em modo escuro."
                width={900}
                height={600}
                className="relative z-10 rounded-2xl border border-outline-variant/30 shadow-2xl"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  )
}
