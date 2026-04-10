import type { LandingCtaHandlers } from '../hooks/useLandingCta'
import { SectionContainer } from '../components/SectionContainer'

type CTASectionProps = Pick<LandingCtaHandlers, 'onStartTrial' | 'onContactExpert'>

export function CTASection({ onStartTrial, onContactExpert }: CTASectionProps) {
  return (
    <section className="px-6 py-32" id="precos" aria-labelledby="cta-heading">
      <SectionContainer className="max-w-4xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-primary/20 bg-gradient-to-br from-surface-container-high to-surface-container py-20 text-center shadow-[0_0_100px_rgba(166,165,255,0.1)]">
          <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-primary/20 blur-[100px]" />
          <div className="relative z-10 px-8">
            <h2
              id="cta-heading"
              className="mb-8 font-headline text-4xl font-extrabold text-on-surface md:text-5xl"
            >
              Escalabilidade sem limites.
            </h2>
            <p className="mx-auto mb-12 max-w-2xl text-xl text-on-surface-variant">
              Comece seu teste grátis hoje e sinta a diferença de uma operação verdadeiramente
              resiliente.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button
                type="button"
                onClick={onStartTrial}
                className="signature-glow rounded-md px-10 py-5 text-xl font-bold text-on-primary-fixed shadow-xl transition-all hover:scale-105 active:scale-95"
              >
                Começar teste grátis
              </button>
              <button
                type="button"
                onClick={onContactExpert}
                className="rounded-md border border-outline-variant/30 bg-transparent px-10 py-5 text-xl font-bold text-on-surface transition-all hover:bg-surface-bright"
              >
                Falar com especialista
              </button>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  )
}
