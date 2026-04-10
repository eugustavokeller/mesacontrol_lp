import type { LandingCtaHandlers } from "../hooks/useLandingCta";
import { media } from "../data/landing";

type HeroSectionProps = Pick<LandingCtaHandlers, "onStartTrial" | "onBookDemo">;

export function HeroSection({ onStartTrial, onBookDemo }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 py-20 md:py-32 lg:flex-row"
    >
      <div className="z-10 flex-1 text-left">
        <span className="mb-6 inline-block rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary">
          Industrial Reliability
        </span>
        <h1 className="mb-8 font-headline text-5xl font-extrabold leading-[1.1] tracking-tighter text-on-surface md:text-7xl">
          O sistema de restaurante que{" "}
          <span className="text-primary">nunca para.</span>
        </h1>
        <p className="mb-10 max-w-xl text-xl leading-relaxed text-on-surface-variant">
          Mesmo sem internet, sua operação continua 100%. Resiliência
          offline-first com performance para os estabelecimentos mais exigentes.
        </p>
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={onStartTrial}
            className="signature-glow rounded-md px-8 py-4 text-lg font-bold text-on-primary-fixed transition-all hover:shadow-[0_0_30px_rgba(166,165,255,0.4)]"
          >
            Testar agora
          </button>
          <button
            type="button"
            onClick={onBookDemo}
            className="rounded-md border border-outline-variant/20 bg-surface-container-highest px-8 py-4 text-lg font-bold text-on-surface transition-all hover:bg-surface-bright"
          >
            Agendar demonstração
          </button>
        </div>
      </div>
      <div className="relative w-full flex-1">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-primary/10 blur-[100px]" />
        <div className="glass-card relative z-10 overflow-hidden rounded-xl border-outline-variant/30 shadow-2xl">
          <img
            src={media.heroDashboard}
            alt="Painel Obsidian POS em modo escuro com gestão de mesas e pedidos."
            width={1440}
            height={900}
            className="h-auto w-full scale-105 opacity-90 transition-transform duration-700 hover:scale-100"
            loading="eager"
            decoding="async"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
        </div>
      </div>
    </section>
  );
}
