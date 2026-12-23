export type BillingCycleId = 'mensal' | 'trimestral' | 'semestral' | 'anual';
export type PlanId = 'essencial' | 'plus' | 'familia' | 'familia-ultimate';
export type ExperienceModeId = 'sofa-ao-vivo' | 'maratona' | 'esportes-live';
export type DeviceId = 'smart-tv' | 'tv-box' | 'celular' | 'computador';

export interface BillingCycle {
  id: BillingCycleId;
  label: string;
  shortPeriod: string;
  months: number;
  discountRate: number;
}

export interface PlanItem {
  id: PlanId;
  name: string;
  tagline: string;
  monthlyPrice: number;
  includedScreens: number;
  recommended?: boolean;
  features: readonly string[];
}

export interface ExperienceMode {
  id: ExperienceModeId;
  tabLabel: string;
  title: string;
  subtitle: string;
  mascotSrc: string;
  mascotAlt: string;
  mascotWidth: number;
  mascotHeight: number;
  signalBadge: string;
  whatsappContext: string;
  highlights: readonly {
    title: string;
    detail: string;
    badge: string;
  }[];
}

export interface DeviceOption {
  id: DeviceId;
  label: string;
  headline: string;
  setupTime: string;
  description: string;
  supportNote: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

/**
 * CONFIGURAÇÃO COMERCIAL CENTRAL DA CAPYPLAY
 * Altere número de WhatsApp, preços, nomes de planos e textos de venda aqui.
 */
export const CAPYPLAY_CONFIG = {
  brandName: 'CapyPlay',
  // Substitua pelo número real com DDI (55) + DDD + número (apenas dígitos)
  whatsappNumber: '5577981320072',
  whatsappDisplay: '(77) 98132-0072',
  supportSchedule: 'Atendimento humano no WhatsApp todos os dias, das 8h às 23h',
  trialHours: 6,
  heroTitle: 'TV ao vivo, filmes e séries no ritmo tranquilo do seu sofá',
  heroSubtitle:
    'Sinal estável para assistir na Smart TV, TV Box ou celular sem travamentos. Fale com a nossa equipe no WhatsApp, receba seus dados de acesso e só dê o play.',
} as const;

export const ALL_PLANS_INCLUDED = [
  '6 horas de teste grátis antes de pagar',
  'Acesso total à plataforma',
  'Todos os canais de TV ao vivo',
  'Catálogo completo de filmes e séries',
  'Suporte humano pelo WhatsApp',
] as const;

export const BILLING_CYCLES: readonly BillingCycle[] = [
  {
    id: 'mensal',
    label: 'Mensal',
    shortPeriod: 'mês',
    months: 1,
    discountRate: 0,
  },
  {
    id: 'trimestral',
    label: 'Trimestral',
    shortPeriod: '3 meses',
    months: 3,
    discountRate: 0.1,
  },
  {
    id: 'semestral',
    label: 'Semestral',
    shortPeriod: '6 meses',
    months: 6,
    discountRate: 0.15,
  },
  {
    id: 'anual',
    label: 'Anual',
    shortPeriod: '12 meses',
    months: 12,
    discountRate: 0.25,
  },
] as const;

export const BASE_SINGLE_SCREEN_MONTHLY = 29.9;

export const PLANS: readonly PlanItem[] = [
  {
    id: 'essencial',
    name: 'Essencial',
    tagline: 'Acesso completo na sua tela principal.',
    monthlyPrice: 29.9,
    includedScreens: 1,
    features: [
      '1 tela simultânea',
      '6 horas de teste grátis antes do pagamento',
      'Todos os canais de TV, filmes e séries liberados',
      'Sem fidelidade e suporte direto no WhatsApp',
    ],
  },
  {
    id: 'plus',
    name: 'Plus',
    tagline: 'Ideal para assistir na sala e em outro cômodo ao mesmo tempo.',
    monthlyPrice: 49.9,
    includedScreens: 2,
    recommended: true,
    features: [
      '2 telas simultâneas com desconto multi-tela',
      '6 horas de teste grátis antes do pagamento',
      'Todos os canais de TV, filmes e séries liberados',
      'Sem fidelidade e suporte direto no WhatsApp',
    ],
  },
  {
    id: 'familia',
    name: 'Família',
    tagline: 'Três telas simultâneas para a casa toda assistir sem disputa.',
    monthlyPrice: 64.9,
    includedScreens: 3,
    features: [
      '3 telas simultâneas com desconto multi-tela',
      '6 horas de teste grátis antes do pagamento',
      'Todos os canais de TV, filmes e séries liberados',
      'Sem fidelidade e suporte direto no WhatsApp',
    ],
  },
  {
    id: 'familia-ultimate',
    name: 'Família Ultimate',
    tagline: 'Máxima liberdade com quatro telas ao mesmo tempo.',
    monthlyPrice: 79.9,
    includedScreens: 4,
    features: [
      '4 telas simultâneas com o melhor valor por tela',
      '6 horas de teste grátis antes do pagamento',
      'Todos os canais de TV, filmes e séries liberados',
      'Sem fidelidade e suporte direto no WhatsApp',
    ],
  },
] as const;

export const EXPERIENCE_MODES: readonly ExperienceMode[] = [
  {
    id: 'sofa-ao-vivo',
    tabLabel: 'TV ao vivo',
    title: 'Canais organizados e troca rápida pelo controle remoto',
    subtitle:
      'Grade limpa separada por categoria, guia de programação atualizado e estabilidade para assistir com calma no fim do dia.',
    mascotSrc: '/assets/mascot-sofa.png',
    mascotAlt: 'Mascote capivara da CapyPlay relaxada no sofá com pipoca e controle remoto',
    mascotWidth: 720,
    mascotHeight: 523,
    signalBadge: 'Full HD e 4K UHD',
    whatsappContext: 'canais ao vivo na TV',
    highlights: [
      {
        title: 'Programação linear completa',
        detail: 'Jornalismo, variedades, documentários, música e canais regionais em uma grade fácil de navegar.',
        badge: 'Guia EPG',
      },
      {
        title: 'Troca ágil entre sinais',
        detail: 'Servidor nacional com resposta rápida para você mudar de canal sem esperar tela carregando.',
        badge: 'Rota nacional',
      },
      {
        title: 'Imagem limpa em tela grande',
        detail: 'Sinais otimizados para Smart TVs 4K e Full HD sem perda de nitidez em cenas escuras.',
        badge: '4K UHD',
      },
      {
        title: 'Sem equipamento proprietário',
        detail: 'Usa a internet que você já tem direto na sua Smart TV, TV Box ou celular.',
        badge: 'Sem cabos',
      },
    ],
  },
  {
    id: 'maratona',
    tabLabel: 'Filmes e séries',
    title: 'Catálogo sob demanda para maratonar no seu ritmo',
    subtitle:
      'Estreias recentes, temporadas completas e clássicos com opção de áudio dublado ou legendado, sempre atualizados.',
    mascotSrc: '/assets/mascot-maratona.png',
    mascotAlt: 'Mascote capivara da CapyPlay enrolada no cobertor maratonando séries no sofá',
    mascotWidth: 720,
    mascotHeight: 523,
    signalBadge: 'Dublado e legendado',
    whatsappContext: 'catálogo de filmes e séries',
    highlights: [
      {
        title: 'Lançamentos e coleções organizadas',
        detail: 'Ação, drama, comédia, suspense e animações separados por gênero para achar o que ver em segundos.',
        badge: 'Sob demanda',
      },
      {
        title: 'Séries com episódios em sequência',
        detail: 'Acompanhe temporadas inteiras com marcação de onde parou na TV ou no celular.',
        badge: 'Temporadas',
      },
      {
        title: 'Áudio dublado e original',
        detail: 'Alterne entre dublagem em português e áudio original com legenda direto no player.',
        badge: 'Multi-áudio',
      },
      {
        title: 'Área infantil protegida',
        detail: 'Desenhos e animações dubladas com opção de senha numérica para categorias restritas.',
        badge: 'Controle PIN',
      },
    ],
  },
  {
    id: 'esportes-live',
    tabLabel: 'Esportes e fluidez',
    title: 'Jogos ao vivo em 60 quadros por segundo sem travar na hora do gol',
    subtitle:
      'Fluxo preparado para horários de rodada cheia, com múltiplas rotas de transmissão e suporte humano se precisar ajustar algo.',
    mascotSrc: '/assets/mascot-live.png',
    mascotAlt: 'Mascote capivara da CapyPlay com fones de ouvido em modo transmissão ao vivo',
    mascotWidth: 720,
    mascotHeight: 523,
    signalBadge: '60 fps anti-travamento',
    whatsappContext: 'esportes ao vivo em 60 fps',
    highlights: [
      {
        title: 'Movimento fluido em 60 fps',
        detail: 'Transmissões esportivas com alta taxa de quadros para acompanhar lances rápidos sem borrão.',
        badge: '60 fps',
      },
      {
        title: 'Contingência em dia de clássico',
        detail: 'Rotas alternativas prontas para manter a partida estável mesmo com pico de audiência.',
        badge: 'Estabilidade',
      },
      {
        title: 'Cobertura de múltiplas modalidades',
        detail: 'Futebol nacional e internacional, lutas, automobilismo, basquete e grandes torneios.',
        badge: 'Ao vivo',
      },
      {
        title: 'Suporte real no WhatsApp',
        detail: 'Fala com gente de verdade no WhatsApp caso queira trocar de servidor ou ajustar o player.',
        badge: 'Suporte humano',
      },
    ],
  },
] as const;

export const TRUST_METRICS = [
  {
    label: 'Ativação',
    value: 'Dados por WhatsApp',
    detail: 'Você recebe seu acesso e o passo a passo exato do seu aparelho.',
  },
  {
    label: 'Internet recomendada',
    value: '15 Mbps',
    detail: '15 Mbps para Full HD estável e a partir de 30 Mbps para 4K UHD.',
  },
  {
    label: 'Compromisso',
    value: 'Zero fidelidade',
    detail: 'Modelo pré-pago sem cartão cadastrado e sem multa de cancelamento.',
  },
  {
    label: 'Suporte técnico',
    value: 'Todos os dias',
    detail: 'Atendimento direto no WhatsApp das 8h às 23h sem robô travando.',
  },
] as const;

export const DEVICE_OPTIONS: readonly DeviceOption[] = [
  {
    id: 'smart-tv',
    label: 'Smart TV',
    headline: 'Samsung, LG, Roku, TCL e Android TV',
    setupTime: 'Cerca de 3 minutos',
    description:
      'Baixe o aplicativo compatível direto na loja da sua TV. Nossa equipe orienta no WhatsApp ou ajuda a enviar a lista para a tela em poucos minutos.',
    supportNote: 'Funciona direto no controle original da TV, sem comprar aparelho extra.',
  },
  {
    id: 'tv-box',
    label: 'TV Box e Fire TV',
    headline: 'Fire TV Stick, Mi Box, Chromecast e TV Box Android',
    setupTime: 'Cerca de 2 minutos',
    description:
      'Informe os dados enviados no WhatsApp e toda a grade de canais, filmes e séries carrega pronta para assistir na sua sala.',
    supportNote: 'Ótima opção para transformar qualquer TV comum em central de streaming fluida.',
  },
  {
    id: 'celular',
    label: 'Celular e tablet',
    headline: 'Android e iPhone (iOS)',
    setupTime: 'Cerca de 2 minutos',
    description:
      'Assista pelo Wi-Fi de casa ou em viagens no 4G/5G com acesso rápido a todos os canais ao vivo, filmes e séries.',
    supportNote: 'Leve sua conta no bolso e assista de onde estiver.',
  },
  {
    id: 'computador',
    label: 'Computador',
    headline: 'Windows, Mac e Apple TV',
    setupTime: 'Menos de 2 minutos',
    description:
      'Acesse direto no computador ou na Apple TV com orientação completa da nossa equipe pelo WhatsApp.',
    supportNote: 'Prático para acompanhar jogos ao vivo ou séries em uma segunda tela.',
  },
] as const;

export const ONBOARDING_STEPS = [
  {
    number: 1,
    title: 'Chame no WhatsApp com o plano ou pedido de teste',
    description:
      'Clique em qualquer botão da página: a mensagem já abre pronta com o plano ou aparelho escolhido.',
  },
  {
    number: 2,
    title: 'Receba os dados por WhatsApp com orientação',
    description:
      'Nossa equipe envia seu acesso de teste por 6 horas e acompanha a configuração na sua Smart TV, TV Box, celular ou computador.',
  },
  {
    number: 3,
    title: 'Teste por 6 horas e dê o play sem compromisso',
    description:
      'Confira canais ao vivo, filmes e séries na sua tela antes de pagar. Gostou? É só confirmar a assinatura pelo WhatsApp.',
  },
] as const;

export const FAQ_ENTRIES: readonly FaqEntry[] = [
  {
    id: 'como-comprar',
    question: 'Como funciona a compra pelo WhatsApp?',
    answer:
      'Todo o atendimento, pagamento e envio de dados acontecem direto no nosso WhatsApp oficial. Você escolhe a quantidade de telas e o período aqui no site, envia a mensagem pronta e recebe seu acesso com suporte na instalação.',
  },
  {
    id: 'diferenca-planos',
    question: 'Qual a diferença entre os planos Essencial, Plus, Família e Família Ultimate?',
    answer:
      'Todos os planos liberam acesso total à plataforma, com todos os canais de TV ao vivo, filmes e séries. A única diferença entre eles é a quantidade de telas simultâneas: 1 tela no Essencial, 2 telas no Plus, 3 telas no Família e 4 telas no Família Ultimate.',
  },
  {
    id: 'teste-gratis',
    question: 'Posso testar antes de assinar?',
    answer:
      'Sim. Basta clicar em pedir teste no WhatsApp informando qual aparelho você usa. Enviamos um acesso temporário para você conferir a qualidade da imagem e a estabilidade na sua própria internet antes de fechar qualquer plano.',
  },
  {
    id: 'internet-minima',
    question: 'Qual velocidade de internet preciso para não travar?',
    answer:
      'Para assistir em Full HD com folga, 15 Mbps estáveis já bastam. Para canais e filmes em 4K UHD a 60 fps, recomendamos a partir de 30 Mbps. Sempre que possível, usar cabo de rede ou Wi-Fi 5 GHz melhora ainda mais a estabilidade.',
  },
  {
    id: 'fidelidade',
    question: 'Tem fidelidade ou cobrança automática no cartão?',
    answer:
      'Não. A CapyPlay funciona no formato pré-pago: sem contrato de fidelidade, sem multa e sem cartão cadastrado. Quando seu período terminar, você decide pelo WhatsApp se deseja renovar.',
  },
  {
    id: 'smart-tv',
    question: 'Em quais aparelhos a CapyPlay funciona?',
    answer:
      'Funciona nas principais Smart TVs (Samsung, LG, Roku, TCL, Android TV e Google TV), além de TV Box, Fire TV Stick, Chromecast, celulares Android e iPhone, computadores (Windows e Mac) e Apple TV. Nossa equipe envia os dados por WhatsApp e ajuda na configuração passo a passo.',
  },
] as const;

export interface PlanPricing {
  monthlyEquivalent: number;
  perScreenMonthly: number;
  totalPrice: number;
  savings: number;
  multiScreenDiscountPercent: number;
}

export function computePlanPricing(plan: PlanItem, cycle: BillingCycle): PlanPricing {
  const fullCycleBeforeDiscount = roundMoney(plan.monthlyPrice * cycle.months);
  const monthlyEquivalent = roundMoney(plan.monthlyPrice * (1 - cycle.discountRate));
  const totalPrice = roundMoney(monthlyEquivalent * cycle.months);
  const savings = roundMoney(Math.max(0, fullCycleBeforeDiscount - totalPrice));
  const perScreenMonthly = roundMoney(monthlyEquivalent / plan.includedScreens);

  const separateScreensMonthly = BASE_SINGLE_SCREEN_MONTHLY * plan.includedScreens;
  const multiScreenDiscountPercent =
    plan.includedScreens > 1
      ? Math.round((1 - plan.monthlyPrice / separateScreensMonthly) * 100)
      : 0;

  return {
    monthlyEquivalent,
    perScreenMonthly,
    totalPrice,
    savings,
    multiScreenDiscountPercent,
  };
}

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}
