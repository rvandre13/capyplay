import { Check, MessageCircle, Monitor, Star } from 'lucide-react';
import {
  ALL_PLANS_INCLUDED,
  BILLING_CYCLES,
  CAPYPLAY_CONFIG,
  PLANS,
  computePlanPricing,
  type BillingCycleId,
} from '../config/capyplay';
import { buildWhatsAppLink, formatBRL } from '../utils/whatsapp';

interface PlansSectionProps {
  billingCycleId: BillingCycleId;
  onSelectCycle: (cycleId: BillingCycleId) => void;
}

export function PlansSection({ billingCycleId, onSelectCycle }: PlansSectionProps) {
  const activeCycle =
    BILLING_CYCLES.find((cycle) => cycle.id === billingCycleId) ?? BILLING_CYCLES[0];

  const trialWhatsappUrl = buildWhatsAppLink(
    `Olá! Gostaria de pedir o teste grátis da ${CAPYPLAY_CONFIG.brandName} antes de escolher o meu plano.`,
  );

  return (
    <section id="planos" className="border-b border-[#242B42] bg-[#0B0D17] py-12 md:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-[20px] leading-[1.25] font-bold text-white md:text-[24px]">
              Acesso total em todos os planos — escolha apenas quantas telas precisa
            </h2>
            <p className="mt-2 font-sans text-[14px] leading-[1.5] text-[#94A3B8] md:text-[16px]">
              Todos os planos liberam filmes, séries e TV ao vivo e incluem{' '}
              <strong className="font-semibold text-white">
                {CAPYPLAY_CONFIG.trialHours}&nbsp;horas de teste grátis antes de fazer o pagamento
              </strong>
              . Quanto mais telas ou maior o período, maior o desconto.
            </p>
          </div>

          <div
            role="radiogroup"
            aria-label="Período do plano"
            className="inline-flex flex-wrap gap-1.5 rounded-[16px] border border-[#242B42] bg-[#161B2E] p-1 sm:rounded-full"
          >
            {BILLING_CYCLES.map((cycle) => {
              const isSelected = cycle.id === activeCycle.id;
              return (
                <button
                  key={cycle.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectCycle(cycle.id)}
                  className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 font-sans text-[13px] font-medium transition-colors sm:px-4 sm:text-[14px] ${
                    isSelected
                      ? 'bg-[#FF6600] font-semibold text-white'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  <span>{cycle.label}</span>
                  {cycle.discountRate > 0 ? (
                    <span
                      className={`tabular-nums text-[12px] font-medium ${
                        isSelected ? 'text-white' : 'text-[#00F5D4]'
                      }`}
                    >
                      −{Math.round(cycle.discountRate * 100)}%
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        {/* Garantia unificada de acesso total */}
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-y border-[#242B42] py-4 font-sans text-[14px] text-[#94A3B8]">
          {ALL_PLANS_INCLUDED.map((benefit) => (
            <li key={benefit} className="inline-flex items-center gap-2">
              <Check
                size={16}
                strokeWidth={2}
                aria-hidden="true"
                className="shrink-0 text-[#00F5D4]"
              />
              <span className="text-white">{benefit}</span>
            </li>
          ))}
        </ul>

        {/* Grade de 4 planos por quantidade de telas */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4 xl:items-stretch">
          {PLANS.map((plan) => {
            const pricing = computePlanPricing(plan, activeCycle);
            const screensText =
              plan.includedScreens === 1
                ? '1 tela simultânea'
                : `${plan.includedScreens} telas simultâneas`;

            const periodSummary =
              activeCycle.months === 1
                ? `${formatBRL(pricing.monthlyEquivalent)}/mês`
                : `${formatBRL(pricing.monthlyEquivalent)}/mês (total de ${formatBRL(pricing.totalPrice)} a cada ${activeCycle.shortPeriod})`;

            const planWhatsappUrl = buildWhatsAppLink(
              [
                `Olá! Vim pelo site da ${CAPYPLAY_CONFIG.brandName} e escolhi este plano:`,
                '',
                `• Plano: ${plan.name} (${screensText})`,
                `• Período: ${activeCycle.label}`,
                `• Valor: ${periodSummary}`,
                '',
                `Quero aproveitar as ${CAPYPLAY_CONFIG.trialHours} horas de teste grátis antes de fazer o pagamento da assinatura. Como recebo meus dados de acesso?`,
              ].join('\n'),
            );

            return (
              <article
                key={plan.id}
                className={`flex flex-col justify-between rounded-[12px] bg-[#161B2E] p-6 transition-colors ${
                  plan.recommended
                    ? 'border-[1.5px] border-[#FF6600]'
                    : 'border border-[#242B42] hover:border-[#00F5D4]'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-[18px] leading-[1.3] font-semibold text-white md:text-[20px]">
                      {plan.name}
                    </h3>
                    {plan.recommended ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#FF9500]/40 bg-[#0B0D17] px-2.5 py-1 font-sans text-[12px] font-medium text-[#FF9500]">
                        <Star
                          size={13}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="fill-[#FF9500] text-[#FF9500]"
                        />
                        <span>Mais escolhido</span>
                      </span>
                    ) : null}
                  </div>

                  {/* Destaque claro da quantidade de telas */}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#242B42] bg-[#0B0D17] px-3 py-1 font-sans text-[12px] font-medium text-[#00F5D4] tabular-nums">
                      <Monitor size={14} strokeWidth={2} aria-hidden="true" />
                      <span>{screensText}</span>
                    </span>
                    {pricing.multiScreenDiscountPercent > 0 ? (
                      <span className="font-sans text-[12px] font-medium text-[#94A3B8] tabular-nums">
                        −{pricing.multiScreenDiscountPercent}% multi-tela
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-3 font-sans text-[14px] leading-[1.5] text-[#94A3B8] sm:min-h-[42px]">
                    {plan.tagline}
                  </p>

                  <div className="mt-5 border-y border-[#242B42] py-5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-[32px] leading-none font-bold tracking-[-0.02em] text-white tabular-nums xl:text-[34px]">
                        {formatBRL(pricing.monthlyEquivalent)}
                      </span>
                      <span className="font-sans text-[14px] text-[#94A3B8]">/ mês</span>
                    </div>

                    <p className="mt-1.5 font-sans text-[12px] text-[#00F5D4] tabular-nums">
                      {plan.includedScreens > 1
                        ? `Sai por ${formatBRL(pricing.perScreenMonthly)} por tela ao mês`
                        : 'Valor base para 1 tela'}
                    </p>

                    <p className="mt-1.5 font-sans text-[12px] leading-[1.4] text-[#94A3B8] tabular-nums">
                      {activeCycle.months === 1 ? (
                        <>Pagamento mensal pré-pago</>
                      ) : (
                        <>
                          Total de {formatBRL(pricing.totalPrice)} ({activeCycle.shortPeriod}) —
                          economize{' '}
                          <span className="font-medium text-[#00F5D4]">
                            {formatBRL(pricing.savings)}
                          </span>
                        </>
                      )}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2.5 font-sans text-[14px] leading-[1.45] text-white">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          size={16}
                          strokeWidth={2}
                          aria-hidden="true"
                          className={`mt-0.5 shrink-0 ${
                            plan.recommended ? 'text-[#FF6600]' : 'text-[#00F5D4]'
                          }`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <a
                    href={planWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      plan.recommended
                        ? 'btn-capy-primary w-full'
                        : 'btn-capy-secondary w-full'
                    }
                  >
                    <MessageCircle
                      size={18}
                      strokeWidth={2}
                      aria-hidden="true"
                      className={plan.recommended ? 'text-white' : 'text-[#00F5D4]'}
                    />
                    <span>Assinar no WhatsApp</span>
                  </a>
                  <p className="mt-2.5 text-center font-sans text-[12px] text-[#94A3B8]">
                    Inclui {CAPYPLAY_CONFIG.trialHours}&nbsp;horas de teste grátis antes de pagar
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Faixa de teste grátis para visitantes indecisos */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[12px] border border-[#242B42] bg-[#161B2E] px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-[16px] font-semibold text-white">
              Prefere testar na sua TV antes de assinar?
            </p>
            <p className="mt-1 font-sans text-[14px] text-[#94A3B8]">
              Peça um teste grátis de {CAPYPLAY_CONFIG.trialHours}&nbsp;horas no WhatsApp e veja a
              qualidade rodando na sua internet.
            </p>
          </div>
          <a
            href={trialWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-capy-secondary shrink-0"
          >
            <MessageCircle size={18} strokeWidth={2} aria-hidden="true" className="text-[#00F5D4]" />
            <span>Pedir teste grátis</span>
          </a>
        </div>
      </div>
    </section>
  );
}
