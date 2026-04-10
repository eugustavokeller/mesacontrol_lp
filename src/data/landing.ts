export type ProblemItem = {
  icon: string
  title: string
  description: string
  iconClass: string
}

export const problemIntro = {
  title: 'Fragilidade digital mata o lucro.',
  description:
    'Sistemas baseados puramente em nuvem não foram feitos para o caos de uma cozinha em horário de pico.',
}

export const problemItems: ProblemItem[] = [
  {
    icon: 'cloud_off',
    title: 'Perda de vendas sem internet',
    description:
      'Seu Wi-Fi caiu? Com sistemas comuns, sua operação para. Com Obsidian, nada muda.',
    iconClass: 'text-error',
  },
  {
    icon: 'speed',
    title: 'Sistemas lentos e travamentos',
    description:
      'Interfaces pesadas frustram garçons. Nossa engine em Rust garante latência zero.',
    iconClass: 'text-primary',
  },
  {
    icon: 'hub',
    title: 'Falta de integração',
    description:
      'Pedidos que não chegam na cozinha geram devoluções e prejuízo real.',
    iconClass: 'text-tertiary',
  },
  {
    icon: 'sync_problem',
    title: 'Sincronização manual',
    description:
      'Esqueça exportar planilhas. Tudo sincroniza sozinho assim que o sinal volta.',
    iconClass: 'text-primary-dim',
  },
]

export const solutionBlocks = [
  {
    icon: 'database',
    iconBg: 'bg-primary/10',
    iconClass: 'text-primary',
    title: 'Sync Inteligente',
    description:
      'Utilizamos PouchDB/CouchDB para manter os dados no dispositivo e sincronizar em background sem travar a interface.',
  },
  {
    icon: 'memory',
    iconBg: 'bg-tertiary/10',
    iconClass: 'text-tertiary',
    title: 'Motor de Alta Performance',
    description:
      'Lógica de negócio escrita em Rust e compilada em WebAssembly para máxima eficiência energética e velocidade.',
  },
  {
    icon: 'lock',
    iconBg: 'bg-primary-dim/10',
    iconClass: 'text-primary-dim',
    title: 'Segurança de Gradação Militar',
    description:
      'Seus dados são criptografados localmente e durante a transmissão. Você é dono da sua informação.',
  },
] as const

export const workflowSteps = [
  {
    step: 1,
    title: 'Pedido criado',
    description:
      'Interface otimizada para toque rápido, sugestão de acompanhamentos e observações.',
  },
  {
    step: 2,
    title: 'Enviado automaticamente',
    description: 'Sem esperas. O pedido viaja pela rede local em milissegundos.',
  },
  {
    step: 3,
    title: 'Impresso na cozinha',
    description: 'Impressão automática separada por setor (cozinha, bar, sobremesa).',
  },
  {
    step: 4,
    title: 'Finalizado no caixa',
    description:
      'Integração com meios de pagamento locais e fiscais emitidos em segundos.',
  },
] as const

export type Testimonial = {
  quote: string
  name: string
  role: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'O Obsidian mudou o jogo no nosso bar. Noites de chuva costumavam derrubar nosso Wi-Fi e parar tudo. Agora nem percebemos quando cai.',
    name: 'Ricardo Mendes',
    role: 'Proprietário, Bar do Porto',
  },
  {
    quote:
      'A velocidade da interface é assustadora. O garçom tira o pedido e antes de ele sair da mesa, a impressora da cozinha já terminou de apitar.',
    name: 'Ana Clara Silva',
    role: 'Gerente, Bistro Moderno',
  },
  {
    quote:
      'Passei por 3 sistemas antes de chegar no Obsidian. É o único que realmente entrega o que promete sobre funcionamento offline.',
    name: 'Marcos Oliver',
    role: 'Rede Oliver Burger',
  },
]

import dashboardImg from '../assets/dashboard.png'
import detailTableImg from '../assets/detail_table.png'
import productsImg from '../assets/products.png'
import settingsImg from '../assets/settings.png'
import tablesImg from '../assets/tables.png'

export const media = {
  heroDashboard: dashboardImg,
  solutionShowcase: detailTableImg,
  bentoTable: tablesImg,
  products: productsImg,
  settings: settingsImg,
} as const

export type TechItem = {
  label: string
  description?: string
}

export const technologies = {
  eyebrow: 'Tecnologias',
  title: 'Stack moderna, com base industrial.',
  description:
    'Escolhemos tecnologias que priorizam resiliência, performance e operação contínua — mesmo em ambientes hostis.',
  items: [
    { label: 'Rust', description: 'Performance e segurança em baixo nível.' },
    { label: 'WebAssembly', description: 'Execução rápida e eficiente no cliente.' },
    { label: 'Offline-first', description: 'A operação não depende da nuvem.' },
    { label: 'PouchDB', description: 'Base local com sincronização robusta.' },
    { label: 'CouchDB', description: 'Sync e replicação confiáveis.' },
    { label: 'TCP/IP Printing', description: 'Integração direta com impressoras térmicas.' },
    { label: 'React + TypeScript', description: 'UI escalável com tipagem forte.' },
    { label: 'Tailwind CSS', description: 'Design consistente e veloz de iterar.' },
  ] satisfies TechItem[],
} as const

export const footerColumns = [
  {
    title: 'Produto',
    links: [
      { label: 'Recursos', href: '#recursos' },
      { label: 'Preços', href: '#precos' },
      { label: 'Hardware', href: '#recursos' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { label: 'Sobre nós', href: '#' },
      { label: 'Carreiras', href: '#' },
      { label: 'Blog', href: '#' },
    ],
  },
  {
    title: 'Suporte',
    links: [
      { label: 'Ajuda', href: '#' },
      { label: 'Status', href: '#' },
      { label: 'Contato', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacidade', href: '#' },
      { label: 'Termos', href: '#' },
      { label: 'Segurança', href: '#' },
    ],
  },
] as const
