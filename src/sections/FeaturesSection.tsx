import { MaterialIcon } from '../components/MaterialIcon'
import { SectionContainer } from '../components/SectionContainer'
import { media } from '../data/landing'

export function FeaturesSection() {
  return (
    <section
      id="recursos"
      className="bg-surface-container-low py-24"
      aria-labelledby="features-heading"
    >
      <SectionContainer>
        <div className="mb-16 flex items-end justify-between">
          <div>
            <p className="mb-2 block text-xs font-bold uppercase tracking-widest text-primary">
              Capacidades
            </p>
            <h2 id="features-heading" className="font-headline text-4xl font-bold text-on-surface">
              Arquitetura de elite.
            </h2>
          </div>
        </div>
        <div className="grid h-full grid-cols-1 gap-4 md:h-[600px] md:grid-cols-4 md:grid-rows-2">
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-outline-variant/10 bg-surface-container-high p-10 md:col-span-2 md:row-span-2">
            <div>
              <MaterialIcon name="grid_view" className="mb-6 text-4xl text-primary" />
              <h3 className="mb-4 font-headline text-3xl font-bold text-on-surface">
                Controle de Mesas
              </h3>
              <p className="max-w-xs text-on-surface-variant">
                Visão panorâmica em tempo real. Gerencie layouts complexos com arrastar e soltar
                intuitivo.
              </p>
            </div>
            <img
              src={media.bentoTable}
              alt=""
              width={256}
              height={256}
              className="absolute -bottom-10 -right-10 h-64 w-64 rounded-full object-cover opacity-20 grayscale transition-all duration-500 group-hover:grayscale-0"
              loading="lazy"
              decoding="async"
            />
          </div>
          <article className="rounded-xl border border-outline-variant/10 bg-surface-container-high p-8 transition-all hover:border-primary/20 md:col-span-1">
            <MaterialIcon name="restaurant_menu" className="mb-4 text-3xl text-tertiary" />
            <h3 className="mb-2 text-xl font-bold text-on-surface">Comandas Digitais</h3>
            <p className="text-sm leading-relaxed text-on-surface-variant">
              Pedidos enviados instantaneamente via Wi-Fi local, sem depender da nuvem.
            </p>
          </article>
          <article className="rounded-xl border border-outline-variant/10 bg-surface-container-high p-8 transition-all hover:border-primary/20 md:col-span-1">
            <MaterialIcon name="print" className="mb-4 text-3xl text-primary" />
            <h3 className="mb-2 text-xl font-bold text-on-surface">Impressão TCP</h3>
            <p className="text-sm leading-relaxed text-on-surface-variant">
              Conexão direta com impressoras térmicas via protocolo TCP/IP puro.
            </p>
          </article>
          <article className="flex items-center justify-between rounded-xl border border-outline-variant/10 bg-surface-container-high p-8 transition-all hover:border-primary/20 md:col-span-2">
            <div className="max-w-xs">
              <MaterialIcon name="devices" className="mb-4 text-3xl text-primary-dim" />
              <h3 className="mb-2 text-xl font-bold text-on-surface">Multi-dispositivo</h3>
              <p className="text-sm text-on-surface-variant">
                Funciona em tablets, celulares e desktops. Sincronia perfeita entre todos.
              </p>
            </div>
            <div className="hidden gap-2 sm:flex" aria-hidden>
              <div className="h-1 w-12 rounded-full bg-primary/20" />
              <div className="h-1 w-8 rounded-full bg-primary/40" />
              <div className="h-1 w-4 rounded-full bg-primary" />
            </div>
          </article>
        </div>
      </SectionContainer>
    </section>
  )
}
