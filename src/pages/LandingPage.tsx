import {
  BookOpen,
  Check,
  ClipboardList,
  CloudOff,
  CreditCard,
  Download,
  ExternalLink,
  Globe,
  LayoutGrid,
  Menu,
  Monitor,
  Printer,
  RefreshCw,
  Shield,
  Smartphone,
  Sparkles,
  Star,
  Store,
  TrendingUp,
  Users,
  UtensilsCrossed,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import imgGestaoMesas from "@/assets/screenshots/gestao-mesas.png";
import imgComandaDetalhada from "@/assets/screenshots/comanda-detalhada.png";
import imgCardapioMobile from "@/assets/screenshots/cardapio-mobile.png";
import imgMesasMobile from "@/assets/screenshots/mesas-mobile.png";
import imgCardapioWeb from "@/assets/screenshots/cardapio-web.png";
import imgConfirmacaoPedido from "@/assets/screenshots/confirmacao-pedido.png";

const GITHUB_URL = "https://github.com/gustavokeller/mesacontrol_lp";
const RELEASES_URL = `${GITHUB_URL}/releases`;

const cx = {
  text: "text-[#FFFFFF]",
  textMuted: "text-[#94A3B8]",
  textSubtle: "text-[#94A3B8]/55",
  border: "border-[#94A3B8]/25",
  bgCard: "bg-[#1E293B]",
  bgSurface: "bg-[#1E293B]",
  bgPage: "bg-[#020617]",
  bgAlt: "bg-[#1E293B]",
  brand: "text-[#F97316]",
  brandBg: "bg-[#F97316] hover:bg-[#EA580C]",
};

function useReveal<T extends HTMLElement>(): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        if (e?.isIntersecting) setVisible(true);
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return [ref, visible];
}

function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const [ref, visible] = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  const navLinkClass = `text-sm font-medium ${cx.text} hover:underline decoration-[#FFFFFF] underline-offset-4`;

  return (
    <header
      className={`sticky top-0 z-50 border-b ${cx.border} bg-[#020617]/90 backdrop-blur-sm`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
        <a
          href="#"
          className={`flex items-center gap-2 ${cx.text}`}
          onClick={close}
        >
          <UtensilsCrossed
            className={`h-7 w-7 shrink-0 ${cx.brand}`}
            strokeWidth={1.75}
            aria-hidden
          />
          <span className="text-lg font-bold tracking-tight">MesaControl</span>
        </a>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Principal"
        >
          <a href="#funcionalidades" className={navLinkClass}>
            Funcionalidades
          </a>
          <a href="#produtos" className={navLinkClass}>
            Produtos
          </a>
          <a href="#diferenciais" className={navLinkClass}>
            Diferenciais
          </a>
          <a
            href={GITHUB_URL}
            className={navLinkClass}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-[8px] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#020617] hover:bg-[#FFFFFF]/90 sm:inline-flex"
          >
            <ExternalLink className="h-4 w-4" strokeWidth={2} aria-hidden />
            Aproveitar
          </a>

          <button
            type="button"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-[8px] border ${cx.border} md:hidden ${cx.bgCard}`}
            aria-expanded={open}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">Menu</span>
            {open ? (
              <X
                className="h-5 w-5 text-[#FFFFFF]"
                strokeWidth={2}
                aria-hidden
              />
            ) : (
              <Menu
                className="h-5 w-5 text-[#FFFFFF]"
                strokeWidth={2}
                aria-hidden
              />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          className={`border-t ${cx.border} ${cx.bgCard} px-4 py-4 shadow-card md:hidden`}
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            <a
              href="#funcionalidades"
              className={`${navLinkClass} py-2`}
              onClick={close}
            >
              Funcionalidades
            </a>
            <a
              href="#produtos"
              className={`${navLinkClass} py-2`}
              onClick={close}
            >
              Produtos
            </a>
            <a
              href="#diferenciais"
              className={`${navLinkClass} py-2`}
              onClick={close}
            >
              Diferenciais
            </a>
            <a
              href={GITHUB_URL}
              className={`${navLinkClass} py-2`}
              target="_blank"
              rel="noreferrer"
              onClick={close}
            >
              Aproveitar
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#FFFFFF] px-4 py-3 text-sm font-medium text-[#020617]"
              onClick={close}
            >
              <ExternalLink className="h-4 w-4" aria-hidden />
              Aproveitar
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section className={`${cx.bgPage} px-4 py-16 sm:px-8 sm:py-24`}>
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-16">
        <div>
          <span
            className={`inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-[14px] ${cx.bgSurface} px-3 py-1.5 text-xs font-semibold ${cx.textMuted}`}
          >
            <span className="inline-flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
              Sem mensalidade obrigatória
            </span>
            <span className={cx.textSubtle} aria-hidden>
              ·
            </span>
            <span className="inline-flex items-center gap-1">
              <CloudOff className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
              Funciona sem internet
            </span>
            <span className={cx.textSubtle} aria-hidden>
              ·
            </span>
            <span className="inline-flex items-center gap-1">
              <Store className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
              Feito para restaurantes
            </span>
          </span>
          <h1
            className={`mt-6 text-4xl font-bold leading-[1.1] tracking-[-0.44px] ${cx.text} sm:text-5xl lg:text-[56px]`}
          >
            O POS que não
            <br />
            trava na hora
            <br />
            do rush.
          </h1>
          <p
            className={`mt-6 max-w-xl text-lg font-normal leading-relaxed ${cx.textMuted}`}
          >
            MesaControl reúne o que importa no salão: mesas, pedidos e impressão
            na cozinha — tudo continua rodando mesmo quando a internet falha.
            Quando você está online, integramos cardápio digital com pagamentos
            e delivery no mesmo ecossistema. Caixa, equipe e cliente no mesmo
            fluxo, sem complicação.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={RELEASES_URL}
              className={`inline-flex items-center justify-center gap-2 rounded-[8px] px-6 py-3.5 text-base font-medium text-[#FFFFFF] transition-colors ${cx.brandBg}`}
            >
              <Download className="h-5 w-5" strokeWidth={2} aria-hidden />
              Baixar para Desktop
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#94A3B8]/40 ${cx.bgPage} px-6 py-3.5 text-base font-medium ${cx.text} transition-colors hover:bg-[#1E293B]`}
            >
              <ExternalLink className="h-5 w-5" strokeWidth={2} aria-hidden />
              Conheça o projeto
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-stretch gap-4 sm:gap-0">
            <div
              className={`flex min-w-[140px] flex-1 flex-col ${cx.border} sm:border-r sm:pr-6`}
            >
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-semibold ${cx.text}`}
              >
                <Zap
                  className={`h-3.5 w-3.5 ${cx.brand}`}
                  strokeWidth={2}
                  aria-hidden
                />
                Sempre disponível
              </span>
              <span className={`mt-1 text-xs font-normal ${cx.textMuted}`}>
                Seu salão não para quando a rede cai
              </span>
            </div>
            <div
              className={`flex min-w-[140px] flex-1 flex-col ${cx.border} sm:border-r sm:px-6`}
            >
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-semibold ${cx.text}`}
              >
                <Printer
                  className={`h-3.5 w-3.5 ${cx.brand}`}
                  strokeWidth={2}
                  aria-hidden
                />
                Cozinha no ritmo
              </span>
              <span className={`mt-1 text-xs font-normal ${cx.textMuted}`}>
                Pedidos impressos onde sua equipe precisa
              </span>
            </div>
            <div className="flex min-w-[140px] flex-1 flex-col sm:pl-6">
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-semibold ${cx.text}`}
              >
                <LayoutGrid
                  className={`h-3.5 w-3.5 ${cx.brand}`}
                  strokeWidth={2}
                  aria-hidden
                />
                Tudo integrado
              </span>
              <span className={`mt-1 text-xs font-normal ${cx.textMuted}`}>
                Caixa, garçom e cliente na mesma operação
              </span>
            </div>
          </div>
        </div>
        <div className="p-2">
          <div className="overflow-hidden rounded-[20px] shadow-card ring-1 ring-[#94A3B8]/15">
            <img
              src={imgGestaoMesas}
              alt="Tela do MesaControl com grade de mesas do salão, status livre e ocupada"
              className="block w-full object-cover"
              loading="lazy"
              width={800}
              height={600}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  const items = [
    {
      title: "Funciona sem internet",
      desc: "Atendimento segue mesmo com queda de rede",
    },
    {
      title: "Impressão inteligente",
      desc: "Cada setor recebe só o que precisa ver",
    },
    {
      title: "Seus dados, seu negócio",
      desc: "Informação guardada aí com você, no caixa",
    },
    {
      title: "Online completo",
      desc: "Cardápio digital com pagamento e delivery quando há conexão",
    },
  ];
  return (
    <section className={`border-y ${cx.border} ${cx.bgAlt} py-6`}>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 sm:grid-cols-4 sm:px-8">
        {items.map((item) => (
          <div key={item.title}>
            <p className={`text-sm font-semibold ${cx.text}`}>{item.title}</p>
            <p className={`mt-1 text-xs font-normal ${cx.textMuted}`}>
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

const FEATURES: { Icon: LucideIcon; title: string; desc: string }[] = [
  {
    Icon: UtensilsCrossed,
    title: "Gestão de mesas",
    desc: "Status em tempo real: livre, ocupada, pagando. Abertura e fechamento de comandas com um toque.",
  },
  {
    Icon: ClipboardList,
    title: "Comandas inteligentes",
    desc: "Monte o pedido com calma, envie à cozinha no momento certo e siga com um novo pedido sem retrabalho.",
  },
  {
    Icon: Printer,
    title: "Impressão para cozinha e bar",
    desc: "Cada pedido vai para a impressora certa, sem travar a tela do caixa nem misturar setores.",
  },
  {
    Icon: Smartphone,
    title: "App para a equipe de salão",
    desc: "Garçons veem mesas, cardápio e avisos em tempo real — menos idas e vindas e mais agilidade.",
  },
  {
    Icon: Globe,
    title: "Cardápio no celular do cliente",
    desc: "QR code na mesa ou link para delivery: fotos, categorias e pedido direto. Com internet, evolui para pagamentos e entrega integrados ao que você já usa no caixa.",
  },
  {
    Icon: RefreshCw,
    title: "Pronto para crescer",
    desc: "Quando quiser conectar filiais ou backup na nuvem, a base já está preparada — sem refazer tudo do zero.",
  },
];

function FeaturesGrid() {
  return (
    <section id="funcionalidades" className={`${cx.bgPage} px-4 py-20 sm:px-8`}>
      <div className="mx-auto max-w-6xl">
        <h2 className={`mb-12 text-center text-[28px] font-bold ${cx.text}`}>
          Tudo o que seu restaurante precisa
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ Icon, title, desc }) => (
            <Reveal key={title}>
              <article
                className={`shadow-card-hover h-full rounded-[20px] ${cx.bgCard} p-6 shadow-card ring-1 ring-[#94A3B8]/15`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${cx.brand}`}
                  style={{ backgroundColor: "var(--icon-tint-bg)" }}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className={`mt-4 text-base font-semibold ${cx.text}`}>
                  {title}
                </h3>
                <p
                  className={`mt-2 text-sm font-normal leading-relaxed ${cx.textMuted}`}
                >
                  {desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((text) => (
        <li key={text} className={`flex gap-3 text-sm font-medium ${cx.text}`}>
          <Check
            className={`mt-0.5 h-4 w-4 shrink-0 ${cx.brand}`}
            strokeWidth={2.5}
            aria-hidden
          />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

function ProductShowcase() {
  const p1Checks = [
    "Visão clara de todas as mesas, por ambiente ou setor",
    "Comanda completa: itens, observações e acompanhamento do que já foi enviado",
    "Envio à cozinha no clique — novo pedido começa na hora, sem duplicar trabalho",
    "Imprime só o que ainda não foi para a cozinha: menos papel, menos erro",
    "Segue vendendo mesmo com internet instável ou fora do ar",
  ] as const;
  const p2Checks = [
    "Visualização de mesas com status e consumo total",
    "Cardápio integrado para adicionar itens diretamente",
    "Notificações de pedidos prontos",
    "Transferência e fechamento de mesa",
  ] as const;
  const p3Checks = [
    "QR code na mesa ou link para pedir e acompanhar delivery",
    "Navegação por categorias com fotos que vendem",
    "Pagamento online integrado ao canal digital — menos atrito na conversão",
    "Confirmação com resumo, valores e previsão; avisos pelo WhatsApp",
  ] as const;

  const shotWrap = `overflow-hidden rounded-[20px] shadow-card ring-1 ring-[#94A3B8]/15`;

  return (
    <section id="produtos" className={`${cx.bgPage} px-4 sm:px-8`}>
      <div className="mx-auto max-w-6xl py-12 text-center">
        <h2 className={`text-[28px] font-bold ${cx.text}`}>
          Três produtos, um ecossistema
        </h2>
        <p
          className={`mx-auto mt-3 max-w-[560px] text-base font-normal ${cx.textMuted}`}
        >
          Do caixa ao celular do cliente: mesma marca, mesmo fluxo — e, quando
          há conexão, cardápio digital com pagamentos e delivery acoplados à
          operação.
        </p>
      </div>

      <div className={`mx-auto max-w-6xl border-t ${cx.border} py-16`}>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className={`mx-auto max-w-lg ${shotWrap}`}>
              <img
                src={imgComandaDetalhada}
                alt="Comanda detalhada no MesaControl com itens do pedido e catálogo"
                className="block w-full object-cover"
                loading="lazy"
                width={640}
                height={480}
              />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-[14px] ${cx.bgSurface} px-3 py-1 text-xs font-semibold ${cx.textMuted}`}
            >
              <Monitor className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
              PDV · computador no caixa
            </span>
            <h3
              className={`mt-4 text-[22px] font-bold tracking-[-0.18px] ${cx.text}`}
            >
              PDV completo que roda na sua máquina
            </h3>
            <p
              className={`mt-3 text-sm font-normal leading-relaxed ${cx.textMuted}`}
            >
              O centro da operação: mesas, comandas, cozinha e impressão num só
              lugar — rápido, estável e pensado para o rush.
            </p>
            <CheckList items={p1Checks} />
          </div>
        </div>
      </div>

      <div className={`mx-auto max-w-6xl border-t ${cx.border} py-16`}>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-[14px] ${cx.bgSurface} px-3 py-1 text-xs font-semibold ${cx.textMuted}`}
            >
              <Smartphone className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
              App · equipe em movimento
            </span>
            <h3
              className={`mt-4 text-[22px] font-bold tracking-[-0.18px] ${cx.text}`}
            >
              O garçom sempre conectado
            </h3>
            <p
              className={`mt-3 text-sm font-normal leading-relaxed ${cx.textMuted}`}
            >
              App leve para mesas, pedidos e alertas — sincronizado com o que
              acontece na cozinha e no caixa.
            </p>
            <CheckList items={p2Checks} />
          </div>
          <div className="flex flex-wrap justify-center gap-4 lg:justify-end">
            <div className={`max-w-[200px] ${shotWrap}`}>
              <img
                src={imgCardapioMobile}
                alt="Cardápio no app mobile MesaControl para garçom"
                className="block w-full object-cover"
                loading="lazy"
                width={400}
                height={800}
              />
            </div>
            <div className={`max-w-[200px] ${shotWrap}`}>
              <img
                src={imgMesasMobile}
                alt="Lista de mesas no app mobile com status e totais"
                className="block w-full object-cover"
                loading="lazy"
                width={400}
                height={800}
              />
            </div>
          </div>
        </div>
      </div>

      <div className={`mx-auto max-w-6xl border-t ${cx.border} py-16`}>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
              <div className={`max-w-[200px] ${shotWrap}`}>
                <img
                  src={imgCardapioWeb}
                  alt="Cardápio digital com categorias e fotos dos pratos"
                  className="block w-full object-cover"
                  loading="lazy"
                  width={400}
                  height={800}
                />
              </div>
              <div className={`max-w-[200px] ${shotWrap}`}>
                <img
                  src={imgConfirmacaoPedido}
                  alt="Tela de confirmação de pedido com status e timeline"
                  className="block w-full object-cover"
                  loading="lazy"
                  width={400}
                  height={800}
                />
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-[14px] ${cx.bgSurface} px-3 py-1 text-xs font-semibold ${cx.textMuted}`}
            >
              <Globe className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
              Web · cliente no celular
            </span>
            <h3
              className={`mt-4 text-[22px] font-bold tracking-[-0.18px] ${cx.text}`}
            >
              Cardápio digital que converte
            </h3>
            <p
              className={`mt-3 text-sm font-normal leading-relaxed ${cx.textMuted}`}
            >
              Com conexão, o mesmo cardápio digital passa a conversar com
              pagamentos e delivery: o cliente fecha o pedido no celular, você
              mantém o controle no salão e na cozinha — sem soluções soltas.
            </p>
            <CheckList items={p3Checks} />
          </div>
        </div>
      </div>
    </section>
  );
}

function OfflineFirstCallout() {
  return (
    <section className={`border-y ${cx.border} ${cx.bgAlt} px-4 py-20 sm:px-8`}>
      <div className="mx-auto max-w-3xl text-center">
        <div className="flex justify-center">
          <Zap
            className={`h-16 w-16 ${cx.brand}`}
            strokeWidth={1.5}
            aria-hidden
          />
        </div>
        <h2
          className={`mt-6 text-[28px] font-bold tracking-[-0.18px] ${cx.text}`}
        >
          Funciona mesmo sem internet.
        </h2>
        <p
          className={`mx-auto mt-4 max-w-[600px] text-base font-normal leading-relaxed ${cx.textMuted}`}
        >
          O MesaControl nasceu para o restaurante de verdade — aquele em que a
          internet oscila, o movimento não para e cada minuto conta. Tudo roda
          aí com você; quando a rede está estável, você liga o canal digital
          completo: cardápio online, pagamentos e delivery integrados ao que já
          acontece no caixa. Backup ou outras integrações na nuvem entram sem
          travar o que já funciona hoje.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {[
            "Fila de impressão que não trava o caixa",
            "Cada item sabe se já foi para a cozinha",
            "Novo pedido organizado automaticamente após cada envio",
          ].map((label) => (
            <span
              key={label}
              className={`rounded-[14px] ${cx.bgPage} px-5 py-3 text-xs font-semibold ${cx.text} shadow-card ring-1 ring-[#94A3B8]/15`}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const VALUE_PILLARS: { Icon: LucideIcon; label: string }[] = [
  { Icon: Shield, label: "Seus dados no estabelecimento" },
  { Icon: Zap, label: "Agilidade no horário de pico" },
  { Icon: Users, label: "Equipe alinhada: caixa, salão e cozinha" },
  { Icon: Smartphone, label: "Cliente pede pelo próprio celular" },
  {
    Icon: CreditCard,
    label: "Online: cardápio digital, pagamentos e delivery integrados",
  },
  { Icon: Printer, label: "Cozinha e bar sempre informados" },
  { Icon: TrendingUp, label: "Evolui com o tamanho do seu negócio" },
];

function DiferenciaisSection() {
  return (
    <section id="diferenciais" className={`${cx.bgPage} px-4 py-20 sm:px-8`}>
      <div className="mx-auto max-w-4xl text-center">
        <h2 className={`text-[28px] font-bold ${cx.text}`}>
          Por que escolher o MesaControl
        </h2>
        <p
          className={`mx-auto mt-3 max-w-xl text-base font-normal ${cx.textMuted}`}
        >
          Benefícios que seu time sente no dia a dia — não promessas de
          laboratório.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {VALUE_PILLARS.map(({ Icon, label }) => (
            <span
              key={label}
              className={`inline-flex max-w-[280px] items-center gap-2 rounded-[14px] border ${cx.border} ${cx.bgCard} px-[18px] py-2.5 text-left text-sm font-medium leading-snug ${cx.text} shadow-card ring-1 ring-[#94A3B8]/12 sm:max-w-none`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${cx.brand}`}
                strokeWidth={1.75}
                aria-hidden
              />
              {label}
            </span>
          ))}
        </div>
        <p className={`mt-8 text-[13px] font-normal ${cx.textMuted}`}>
          Uma solução pensada para quem vive pico de sexta, almoço corrido e
          cliente na porta — não para slide de reunião.
        </p>
      </div>
    </section>
  );
}

function OpenSourceCTA() {
  return (
    <section className={`${cx.bgPage} px-4 py-24 sm:px-8`}>
      <div className="mx-auto max-w-[640px] text-center">
        <span
          className={`inline-block rounded-[14px] ${cx.bgSurface} px-3 py-1 text-xs font-semibold ${cx.textMuted}`}
        >
          Comunidade aberta
        </span>
        <h2
          className={`mt-6 text-4xl font-bold tracking-[-0.44px] ${cx.text} sm:text-[40px]`}
        >
          Construa junto.
        </h2>
        <p className={`mt-4 text-base font-normal ${cx.textMuted}`}>
          Quer customizar, indicar melhorias ou levar a ideia adiante? O projeto
          recebe contribuições e evolui junto com quem usa no chão do
          restaurante.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center justify-center gap-2 rounded-[8px] px-6 py-3.5 text-base font-medium text-[#FFFFFF] transition-colors ${cx.brandBg}`}
          >
            <Star className="h-5 w-5" strokeWidth={2} aria-hidden />
            Destaque no GitHub
          </a>
          <a
            href={`${GITHUB_URL}#readme`}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center justify-center gap-2 rounded-[8px] ${cx.bgSurface} px-6 py-3.5 text-base font-medium ${cx.text} transition-colors hover:bg-white/5`}
          >
            <BookOpen className="h-5 w-5" strokeWidth={2} aria-hidden />
            Documentação
          </a>
        </div>
        <p
          className={`mt-8 text-center text-[13px] font-normal ${cx.textMuted}`}
        >
          Uma solução criada por{" "}
          <span className={`font-medium ${cx.text}`}>Gustavo Keller</span> — com
          olhar de quem entende a operação de um restaurante de perto.
        </p>
      </div>
    </section>
  );
}

function Footer() {
  const link = `text-sm font-normal ${cx.text} hover:underline`;
  return (
    <footer className={`border-t ${cx.border} ${cx.bgPage} px-4 py-12 sm:px-8`}>
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3 md:items-start">
        <div>
          <div className={`flex items-center gap-2 ${cx.text}`}>
            <UtensilsCrossed
              className={`h-7 w-7 shrink-0 ${cx.brand}`}
              strokeWidth={1.75}
              aria-hidden
            />
            <span className="text-lg font-bold">MesaControl</span>
          </div>
          <p className={`mt-3 text-sm font-normal ${cx.textMuted}`}>
            Mesas, pedidos e cozinha integrados — mesmo quando a internet falha
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 md:justify-center">
          <a
            href={GITHUB_URL}
            className={link}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href={`${GITHUB_URL}#readme`}
            className={link}
            target="_blank"
            rel="noreferrer"
          >
            Documentação
          </a>
          <a href="#diferenciais" className={link}>
            Diferenciais
          </a>
          <a
            href={`${GITHUB_URL}/blob/main/LICENSE`}
            className={link}
            target="_blank"
            rel="noreferrer"
          >
            Licença
          </a>
        </div>
        <p className={`text-[13px] font-normal ${cx.textMuted} md:text-right`}>
          Salão firme offline; online com cardápio, pagamento e delivery
        </p>
      </div>
      <div
        className={`mx-auto mt-10 max-w-6xl border-t ${cx.border} pt-6 text-center text-xs font-normal ${cx.textMuted} md:text-left`}
      >
        © {new Date().getFullYear()} MesaControl. Todos os direitos reservados.
      </div>
    </footer>
  );
}

function LandingPageComponent() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <FeaturesGrid />
        <ProductShowcase />
        <OfflineFirstCallout />
        <DiferenciaisSection />
        <OpenSourceCTA />
      </main>
      <Footer />
    </>
  );
}

export const LandingPage = memo(LandingPageComponent);
