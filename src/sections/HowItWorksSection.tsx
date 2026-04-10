import { SectionContainer } from '../components/SectionContainer'
import { workflowSteps } from '../data/landing'

export function HowItWorksSection() {
  return (
    <section className="py-24 md:py-40" aria-labelledby="workflow-heading">
      <SectionContainer>
        <div className="flex flex-col items-center gap-12 md:flex-row">
          <div className="md:w-1/3">
            <h2 id="workflow-heading" className="mb-6 font-headline text-4xl font-bold text-on-surface">
              Workflow Sem Atrito.
            </h2>
            <p className="text-on-surface-variant">
              Desenhamos cada etapa para ser rápida e à prova de erros, permitindo que sua equipe
              foque no que importa: a hospitalidade.
            </p>
          </div>
          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:w-2/3">
            {workflowSteps.map((step) => (
              <li key={step.step} className="relative pl-12">
                <span
                  className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-primary font-bold text-primary"
                  aria-hidden
                >
                  {step.step}
                </span>
                <h4 className="mb-2 text-lg font-bold text-on-surface">{step.title}</h4>
                <p className="text-sm text-on-surface-variant">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </SectionContainer>
    </section>
  )
}
