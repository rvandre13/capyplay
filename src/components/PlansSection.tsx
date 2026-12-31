import { Check, Clock, Info, Monitor, Play, Star } from 'lucide-react';
import {
  ALL_PLANS_INCLUDED,
  BILLING_CYCLES,
  CAPYPLAY_CONFIG,
  PLANS,
  computePlanPricing,
  type BillingCycleId,
} from '../config/capyplay';
import { trackWhatsAppLead } from '../utils/tracking';
import { buildWhatsAppLink, formatBRL } from '../utils/whatsapp';

interface PlansSectionProps {
  billingCycleId: BillingCycleId;
  onSelectCycle: (cycleId: BillingCycleId) => void;
}

export function PlansSection({ billingCycleId, onSelectCycle }: PlansSectionProps) {
  const activeCycle =
    BILLING_CYCLES.find((cycle) => cycle.id === billingCycleId) ?? BILLING_CYCLES[0];

  const trialWhatsappUrl = buildWhatsAppLink(
    `Olá! Quero aproveitar as ${CAPYPLAY_CONFIG.trialHours} horas de teste grátis da ${CAPYPLAY_CONFIG.brandName} antes de escolher meu plano.`,
  );

  return (
    <section id="planos" className="border-b border-[#242B42] bg-[#0B0D17] py-12 md:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-[20px] leading-[1.25] font-bold text-white md:text-[24px]">
              Acesso total em todos os planos — escolha apenas quantas telas precisa
            </h2>
            <p className="mt-2 font-sans text-[14px] leading-[1.5] text-[#94A3B8] md:text-[16px]">
              Todos os planos liberam filmes, séries e TV ao vivo. Quanto mais telas ou maior o
              período, maior o desconto.
            </p>
          </div>

          <div
            role="radiogroup"
            aria-label="Período do plano"
            className="inline-flex shrink-0 flex-wrap gap-1 rounded-[16px] border border-[#242B42] bg-[#161B2E] p-1 sm:flex-nowrap sm:rounded-full"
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
                  className={`inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 font-sans text-[13px] font-medium transition-colors sm:px-3.5 sm:text-[14px] ${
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

        {/* Destaques transparentes: teste de 4 horas grátis + taxa única do app na 1ª compra */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="flex flex-col items-start justify-between gap-4 rounded-[12px] border-[1.5px] border-[#00F5D4]/55 bg-[#161B2E] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#00F5D4]/40 bg-[#0B0D17] text-[#00F5D4]">
                <Clock size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-[16px] leading-[1.3] font-bold text-white md:text-[18px]">
                  {CAPYPLAY_CONFIG.trialHours}&nbsp;horas de teste grátis antes de fazer o pagamento
                </p>
                <p className="mt-1 font-sans text-[14px] leading-[1.45] text-[#94A3B8]">
                  Experimente todos os canais, filmes e séries na sua tela sem cartão cadastrado —
                  você só paga a assinatura depois de aprovar.
                </p>
              </div>
            </div>
            <a
              href={trialWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppLead({ placement: 'plans-trial-banner' })}
              className="btn-capy-secondary shrink-0"
            >
              <Play size={16} strokeWidth={2} aria-hidden="true" className="text-[#00F5D4]" />
              <span>Testar {CAPYPLAY_CONFIG.trialHours}h grátis</span>
            </a>
          </div>

          <div className="flex items-start gap-3.5 rounded-[12px] border-[1.5px] border-[#FF9500]/55 bg-[#161B2E] px-5 py-4 sm:px-6">
            <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FF9500]/45 bg-[#0B0D17] text-[#FF9500]">
              <Info size={20} strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-[16px] leading-[1.3] font-bold text-white md:text-[18px]">
                Taxa única do app (Smart TV e Roku TV):{' '}
                <span className="text-[#FF9500] tabular-nums">
                  {formatBRL(CAPYPLAY_CONFIG.appActivationFee)}
                </span>
              </p>
              <p className="mt-1 font-sans text-[14px] leading-[1.45] text-[#94A3B8]">
                Cobrada <strong className="font-medium text-white">apenas na 1ª compra</strong> para{' '}
                <strong className="font-medium text-white">Smart TV (LG, Samsung…) e Roku TV</strong>{' '}
                ({formatBRL(CAPYPLAY_CONFIG.appActivationFee)} + valor do plano). A partir daí é
                apenas o valor do plano; demais aparelhos não pagam essa taxa.
              </p>
            </div>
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

            const renewalLabel =
              activeCycle.months === 1
                ? `${formatBRL(pricing.totalPrice)}/mês`
                : `${formatBRL(pricing.totalPrice)} a cada ${activeCycle.shortPeriod}`;

            const planWhatsappUrl = buildWhatsAppLink(
              [
                `Olá! Vim pelo site da ${CAPYPLAY_CONFIG.brandName} e escolhi este plano:`,
                '',
                `• Plano: ${plan.name} (${screensText})`,
                `• Período: ${activeCycle.label}`,
                `• Valor do plano: ${renewalLabel}`,
                `• Em Smart TV (LG, Samsung…) ou Roku TV: 1ª compra ${formatBRL(pricing.firstPurchaseTotal)} (+ taxa única de ${formatBRL(CAPYPLAY_CONFIG.appActivationFee)} do app; depois apenas ${renewalLabel})`,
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

                  {/* Bloco de preço com animação suave ao trocar o período */}
                  <div className="mt-5 border-y border-[#242B42] py-5">
                    <div key={`${plan.id}-${activeCycle.id}`} className="animate-price-swap">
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
                          <>Valor do plano mensal pré-pago</>
                        ) : (
                          <>
                            Plano de {formatBRL(pricing.totalPrice)} ({activeCycle.shortPeriod}) —
                            economize{' '}
                            <span className="font-medium text-[#00F5D4]">
                              {formatBRL(pricing.savings)}
                            </span>
                          </>
                        )}
                      </p>

                      {/* Detalhamento claro da taxa única de R$ 10,00 apenas na 1ª compra em Smart TV / Roku TV */}
                      <div className="mt-3 rounded-[8px] border border-[#242B42] bg-[#0B0D17] px-3 py-2 font-sans text-[12px] leading-[1.4] tabular-nums">
                        <p className="font-medium text-white">
                          1ª compra Smart TV / Roku TV:{' '}
                          <span className="text-[#FF9500]">
                            {formatBRL(pricing.firstPurchaseTotal)}
                          </span>{' '}
                          <span className="font-normal text-[#94A3B8]">
                            (+ {formatBRL(CAPYPLAY_CONFIG.appActivationFee)} taxa única)
                          </span>
                        </p>
                        <p className="mt-0.5 text-[#94A3B8]">
                          Demais aparelhos e renovações:{' '}
                          <span className="font-medium text-white">{renewalLabel}</span>
                        </p>
                      </div>
                    </div>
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
                    onClick={() =>
                      trackWhatsAppLead({
                        placement: 'plan-card',
                        planName: plan.name,
                        cycle: activeCycle.label,
                        value: pricing.totalPrice,
                      })
                    }
                    className={
                      plan.recommended
                        ? 'btn-capy-primary w-full'
                        : 'btn-capy-secondary w-full'
                    }
                  >
                    <Play
                      size={16}
                      strokeWidth={2}
                      aria-hidden="true"
                      className={plan.recommended ? 'text-white' : 'text-[#00F5D4]'}
                    />
                    <span>Assinar plano</span>
                  </a>
                  <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center font-sans text-[12px] font-medium text-[#00F5D4]">
                    <Clock size={13} strokeWidth={2} aria-hidden="true" />
                    <span>{CAPYPLAY_CONFIG.trialHours}h de teste grátis antes de pagar</span>
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
