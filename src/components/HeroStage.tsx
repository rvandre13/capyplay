import { Check, Clock, Play, Radio } from 'lucide-react';
import {
  CAPYPLAY_CONFIG,
  EXPERIENCE_MODES,
  type ExperienceModeId,
} from '../config/capyplay';
import { scrollToSection } from '../utils/scroll';
import { trackWhatsAppLead } from '../utils/tracking';
import { buildWhatsAppLink } from '../utils/whatsapp';

interface HeroStageProps {
  activeModeId: ExperienceModeId;
  onSelectMode: (modeId: ExperienceModeId) => void;
}

const TRUST_BULLETS = [
  `${CAPYPLAY_CONFIG.trialHours} horas de teste grátis antes de pagar a assinatura`,
  'Sem fidelidade e sem cartão cadastrado',
  'Smart TV, TV Box, Fire TV e celular',
] as const;

export function HeroStage({ activeModeId, onSelectMode }: HeroStageProps) {
  const activeMode =
    EXPERIENCE_MODES.find((mode) => mode.id === activeModeId) ?? EXPERIENCE_MODES[0];

  const primaryTrialUrl = buildWhatsAppLink(
    `Olá! Quero pedir o teste grátis de ${CAPYPLAY_CONFIG.trialHours} horas da ${CAPYPLAY_CONFIG.brandName} para conhecer ${activeMode.whatsappContext}.`,
  );

  const modeDetailsUrl = buildWhatsAppLink(
    `Olá! Vi o site da ${CAPYPLAY_CONFIG.brandName} e quero pedir o teste de ${CAPYPLAY_CONFIG.trialHours} horas para ${activeMode.whatsappContext}.`,
  );

  return (
    <section id="topo" className="border-b border-[#242B42] bg-[#0B0D17]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-4 pt-8 pb-12 sm:px-6 md:pt-12 md:pb-16 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-20">
        {/* Coluna editorial — hierarquia e conversão direta */}
        <div className="lg:col-span-5">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#00F5D4]/45 bg-[#161B2E] px-3.5 py-1.5 font-sans text-[13px] font-medium text-[#00F5D4]">
            <Clock size={15} strokeWidth={2} aria-hidden="true" />
            <span>{CAPYPLAY_CONFIG.trialHours}&nbsp;horas de teste grátis antes de pagar</span>
          </div>

          <h1 className="font-display text-[32px] leading-[1.15] font-bold tracking-[-0.02em] text-white md:text-[48px]">
            {CAPYPLAY_CONFIG.heroTitle}
          </h1>

          <p className="mt-4 max-w-[48ch] font-sans text-[14px] leading-[1.5] text-[#94A3B8] md:mt-6 md:text-[16px]">
            {CAPYPLAY_CONFIG.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={primaryTrialUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppLead({ placement: `hero-trial-${activeMode.id}` })}
              className="btn-capy-primary"
            >
              <Play size={16} strokeWidth={2} aria-hidden="true" />
              <span>Testar {CAPYPLAY_CONFIG.trialHours} horas grátis</span>
            </a>

            <a
              href="#planos"
              onClick={(event) => scrollToSection(event, '#planos')}
              className="btn-capy-secondary"
            >
              <span>Ver planos</span>
            </a>
          </div>

          <ul className="mt-8 space-y-2.5 border-t border-[#242B42] pt-6 text-[14px] text-[#94A3B8]">
            {TRUST_BULLETS.map((bullet) => (
              <li key={bullet} className="flex items-center gap-2.5">
                <Check
                  size={16}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="shrink-0 text-[#00F5D4]"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Coluna destaque — Palco Interativo Modo Sofá CapyPlay com animação suave nas trocas */}
        <div className="animate-stage-in lg:col-span-7">
          <div className="overflow-hidden rounded-[16px] border border-[#242B42] bg-[#161B2E]">
            {/* Cabeçalho de status do sinal */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#242B42] px-4 py-3 sm:px-6">
              <div
                key={`badge-${activeMode.id}`}
                className="animate-content-swap inline-flex items-center gap-2 text-[12px] font-medium text-[#00F5D4]"
              >
                <Radio size={16} strokeWidth={2} aria-hidden="true" />
                <span>{activeMode.signalBadge}</span>
              </div>
              <span translate="no" className="text-[12px] font-medium text-[#94A3B8]">
                Modo Sofá CapyPlay
              </span>
            </div>

            {/* Palco central com mascote oficial animado na troca */}
            <div className="grid grid-cols-1 items-center gap-6 bg-[#0B0D17] p-6 sm:grid-cols-12 sm:p-8">
              <div className="flex min-h-[220px] items-center justify-center sm:col-span-6 sm:min-h-[260px]">
                <img
                  key={`mascot-${activeMode.id}`}
                  src={activeMode.mascotSrc}
                  alt={activeMode.mascotAlt}
                  width={activeMode.mascotWidth}
                  height={activeMode.mascotHeight}
                  fetchPriority="high"
                  className="animate-mascot-swap h-auto max-h-[250px] w-full max-w-[300px] object-contain sm:max-h-[290px] sm:max-w-[340px]"
                />
              </div>

              <div key={`copy-${activeMode.id}`} className="animate-content-swap min-w-0 sm:col-span-6">
                <h2 className="font-display text-[20px] leading-[1.25] font-bold text-white md:text-[24px]">
                  {activeMode.title}
                </h2>

                <div className="mt-6">
                  <a
                    href={modeDetailsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppLead({ placement: `hero-stage-${activeMode.id}` })}
                    className="inline-flex w-fit items-center gap-2 font-sans text-[14px] font-medium text-[#00F5D4] underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    <Play size={15} strokeWidth={2} aria-hidden="true" />
                    <span>Testar {activeMode.tabLabel.toLowerCase()} grátis</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Alternador de modos acoplado */}
            <div
              role="tablist"
              aria-label="Escolha o que você mais gosta de assistir"
              className="grid grid-cols-1 divide-y divide-[#242B42] border-t border-[#242B42] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
            >
              {EXPERIENCE_MODES.map((mode, index) => {
                const isSelected = mode.id === activeMode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectMode(mode.id)}
                    onKeyDown={(event) => {
                      if (event.key === 'ArrowRight') {
                        event.preventDefault();
                        onSelectMode(EXPERIENCE_MODES[(index + 1) % EXPERIENCE_MODES.length].id);
                      } else if (event.key === 'ArrowLeft') {
                        event.preventDefault();
                        onSelectMode(
                          EXPERIENCE_MODES[
                            (index - 1 + EXPERIENCE_MODES.length) % EXPERIENCE_MODES.length
                          ].id,
                        );
                      }
                    }}
                    className={`relative flex min-h-[52px] cursor-pointer items-center justify-between gap-2 px-4 py-3 text-left transition-colors focus-visible:outline-offset-[-2px] ${
                      isSelected
                        ? 'bg-[#161B2E] text-white'
                        : 'bg-[#0B0D17] text-[#94A3B8] hover:bg-[#161B2E]/60 hover:text-white'
                    }`}
                  >
                    <span className="font-display text-[15px] font-semibold">{mode.tabLabel}</span>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 shrink-0 rounded-full transition-transform duration-200 ${
                        isSelected ? 'scale-110 bg-[#FF6600]' : 'scale-100 bg-[#242B42]'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#FF6600] transition-transform duration-250 ${
                        isSelected ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
