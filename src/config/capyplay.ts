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
  mascotSrc: string;
  mascotAlt: string;
  mascotWidth: number;
  mascotHeight: number;
  signalBadge: string;
  whatsappContext: string;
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
  whatsappNumber: '5577981320072',
  whatsappDisplay: '(77) 98132-0072',
  supportSchedule: 'Atendimento humano todos os dias, das 8h às 23h',
  trialHours: 4,
  appActivationFee: 10,
  heroTitle: 'TV ao vivo, filmes e séries no ritmo tranquilo do seu sofá',
  heroSubtitle:
    'Sinal estável para assistir na Smart TV, TV Box ou celular sem travamentos. Experimente por 4 horas grátis antes de pagar e ative em minutos.',
} as const;

export const ALL_PLANS_INCLUDED = [
  '4 horas de teste grátis antes de pagar',
  'Acesso total à plataforma',
  'Todos os canais de TV ao vivo',
  'Catálogo completo de filmes e séries',
  'Suporte humano todos os dias',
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
      '4 horas de teste grátis antes do pagamento',
      'Todos os canais de TV, filmes e séries liberados',
      'Sem fidelidade e com suporte humano',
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
      '4 horas de teste grátis antes do pagamento',
      'Todos os canais de TV, filmes e séries liberados',
      'Sem fidelidade e com suporte humano',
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
      '4 horas de teste grátis antes do pagamento',
      'Todos os canais de TV, filmes e séries liberados',
      'Sem fidelidade e com suporte humano',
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
      '4 horas de teste grátis antes do pagamento',
      'Todos os canais de TV, filmes e séries liberados',
      'Sem fidelidade e com suporte humano',
    ],
  },
] as const;

export const EXPERIENCE_MODES: readonly ExperienceMode[] = [
  {
    id: 'sofa-ao-vivo',
    tabLabel: 'TV ao vivo',
    title: 'Canais organizados e troca rápida pelo controle remoto',
    mascotSrc: '/assets/mascot-sofa.png',
    mascotAlt: 'Mascote capivara da CapyPlay relaxada no sofá com pipoca e controle remoto',
    mascotWidth: 720,
    mascotHeight: 523,
    signalBadge: 'Full HD e 4K UHD',
    whatsappContext: 'canais ao vivo na TV',
  },
  {
    id: 'maratona',
    tabLabel: 'Filmes e séries',
    title: 'Catálogo sob demanda para maratonar no seu ritmo',
    mascotSrc: '/assets/mascot-maratona.png',
    mascotAlt: 'Mascote capivara da CapyPlay enrolada no cobertor maratonando séries no sofá',
    mascotWidth: 720,
    mascotHeight: 523,
    signalBadge: 'Dublado e legendado',
    whatsappContext: 'catálogo de filmes e séries',
  },
  {
    id: 'esportes-live',
    tabLabel: 'Esportes e fluidez',
    title: 'Jogos ao vivo em 60 quadros por segundo sem travar na hora do gol',
    mascotSrc: '/assets/mascot-live.png',
    mascotAlt: 'Mascote capivara da CapyPlay com fones de ouvido em modo transmissão ao vivo',
    mascotWidth: 720,
    mascotHeight: 523,
    signalBadge: '60 fps anti-travamento',
    whatsappContext: 'esportes ao vivo em 60 fps',
  },
] as const;

export const DEVICE_OPTIONS: readonly DeviceOption[] = [
  {
    id: 'smart-tv',
    label: 'Smart TV',
    headline: 'Samsung, LG, Roku, TCL e Android TV',
    setupTime: 'Cerca de 3 minutos',
    description:
      'Baixe o aplicativo compatível direto na loja da sua TV. Nossa equipe orienta ou ajuda a enviar a lista para a tela em poucos minutos.',
    supportNote: 'Funciona direto no controle original da TV, sem comprar aparelho extra.',
  },
  {
    id: 'tv-box',
    label: 'TV Box e Fire TV',
    headline: 'Fire TV Stick, Mi Box, Chromecast e TV Box Android',
    setupTime: 'Cerca de 2 minutos',
    description:
      'Informe os dados de acesso recebidos e toda a grade de canais, filmes e séries carrega pronta para assistir na sua sala.',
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
      'Acesse direto no computador ou na Apple TV com orientação completa da nossa equipe para deixar tudo pronto.',
    supportNote: 'Prático para acompanhar jogos ao vivo ou séries em uma segunda tela.',
  },
] as const;

export const ONBOARDING_STEPS = [
  {
    number: 1,
    title: 'Escolha o plano ou peça seu teste de 4 horas',
    description:
      'Clique em qualquer botão da página para abrir o atendimento já com o plano ou aparelho selecionado.',
  },
  {
    number: 2,
    title: 'Receba os dados por WhatsApp com orientação',
    description:
      'Nossa equipe envia seu acesso de teste por 4 horas e acompanha a configuração na sua Smart TV, TV Box, celular ou computador.',
  },
  {
    number: 3,
    title: 'Teste por 4 horas e dê o play sem compromisso',
    description:
      'Confira canais ao vivo, filmes e séries na sua tela antes de pagar. Gostou? É só confirmar a assinatura.',
  },
] as const;

export const FAQ_ENTRIES: readonly FaqEntry[] = [
  {
    id: 'como-comprar',
    question: 'Como funciona a assinatura e o suporte?',
    answer:
      'Todo o atendimento, envio dos dados de acesso e suporte acontecem diretamente pelo nosso WhatsApp oficial. Você escolhe a quantidade de telas e o período aqui no site, testa por 4 horas grátis e só faz o pagamento se aprovar.',
  },
  {
    id: 'taxa-app',
    question: 'Como funciona a taxa única de R$ 10,00 do aplicativo?',
    answer:
      'A taxa única de R$ 10,00 do aplicativo é cobrada apenas na primeira compra para Smart TVs (LG, Samsung…) e Roku TV, somada ao valor do plano escolhido. Esse pagamento é feito somente na primeira vez — nas renovações seguintes você paga apenas o valor do plano. Nos demais aparelhos (Android TV, TV Box, Fire TV, celular e computador), não há essa taxa.',
  },
  {
    id: 'diferenca-planos',
    question: 'Qual a diferença entre os planos Essencial, Plus, Família e Família Ultimate?',
    answer:
      'Todos os planos liberam acesso total à plataforma, com todos os canais de TV ao vivo, filmes e séries. A única diferença entre eles é a quantidade de telas simultâneas: 1 tela no Essencial, 2 telas no Plus, 3 telas no Família e 4 telas no Família Ultimate.',
  },
  {
    id: 'teste-gratis',
    question: 'Como funcionam as 4 horas de teste grátis antes de pagar?',
    answer:
      'Antes de fazer qualquer pagamento, você recebe um acesso temporário de 4 horas para conferir os canais, filmes e séries rodando na sua própria internet e no seu aparelho. Não pedimos cartão e só assina se gostar.',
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
      'Não. A CapyPlay funciona no formato pré-pago: sem contrato de fidelidade, sem multa e sem cartão cadastrado. Quando seu período terminar, você decide se deseja renovar.',
  },
  {
    id: 'smart-tv',
    question: 'Em quais aparelhos a CapyPlay funciona?',
    answer:
      'Funciona nas principais Smart TVs (Samsung, LG, Roku, TCL, Android TV e Google TV), além de TV Box, Fire TV Stick, Chromecast, celulares Android e iPhone, computadores (Windows e Mac) e Apple TV. Nossa equipe ajuda na configuração passo a passo.',
  },
] as const;

export interface PlanPricing {
  monthlyEquivalent: number;
  perScreenMonthly: number;
  totalPrice: number;
  firstPurchaseTotal: number;
  savings: number;
  multiScreenDiscountPercent: number;
}

export function computePlanPricing(plan: PlanItem, cycle: BillingCycle): PlanPricing {
  const fullCycleBeforeDiscount = roundMoney(plan.monthlyPrice * cycle.months);
  const monthlyEquivalent = roundMoney(plan.monthlyPrice * (1 - cycle.discountRate));
  const totalPrice = roundMoney(monthlyEquivalent * cycle.months);
  const firstPurchaseTotal = roundMoney(totalPrice + CAPYPLAY_CONFIG.appActivationFee);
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
    firstPurchaseTotal,
    savings,
    multiScreenDiscountPercent,
  };
}

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}
