import { MessageCircle } from 'lucide-react';
import {
  CAPYPLAY_CONFIG,
  EXPERIENCE_MODES,
  TRUST_METRICS,
  type ExperienceModeId,
} from '../config/capyplay';
import { buildWhatsAppLink } from '../utils/whatsapp';

interface ExperienceSectionProps {
  activeModeId: ExperienceModeId;
  onSelectMode: (modeId: ExperienceModeId) => void;
}

export function ExperienceSection({ activeModeId, onSelectMode }: ExperienceSectionProps) {
  const activeMode =
    EXPERIENCE_MODES.find((mode) => mode.id === activeModeId) ?? EXPERIENCE_MODES[0];

  const whatsappTopicUrl = buildWhatsAppLink(
    `Olá! Quero saber como funciona ${activeMode.whatsappContext} na ${CAPYPLAY_CONFIG.brandName}.`,
  );

  return (
    <section id="experiencia" className="border-b border-[#242B42] bg-[#0B0D17] py-12 md:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-[20px] leading-[1.25] font-bold text-white md:text-[24px]">
              Feita para abrir a TV e assistir sem dor de cabeça
            </h2>
            <p className="mt-2 font-sans text-[14px] leading-[1.5] text-[#94A3B8] md:text-[16px]">
              Veja o que cada frente da CapyPlay entrega no dia a dia — com navegação simples e
              suporte de verdade quando você precisar.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Frentes de conteúdo CapyPlay"
            className="flex flex-wrap gap-2"
          >
            {EXPERIENCE_MODES.map((mode) => {
              const isSelected = mode.id === activeMode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectMode(mode.id)}
                  className={`min-h-[40px] cursor-pointer rounded-full border px-4 py-2 font-sans text-[14px] font-medium transition-colors ${
                    isSelected
                      ? 'border-[#FF6600] bg-[#FF6600] font-semibold text-white'
                      : 'border-[#242B42] bg-[#161B2E] text-[#94A3B8] hover:border-[#00F5D4] hover:text-white'
                  }`}
                >
                  {mode.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Painel editorial estruturado por divisórias sutis — sem excesso de cards */}
        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#242B42] pt-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <span className="inline-flex rounded-full border border-[#242B42] bg-[#161B2E] px-3 py-1 font-sans text-[12px] font-medium text-[#00F5D4]">
              {activeMode.signalBadge}
            </span>
            <h3 className="mt-4 font-display text-[18px] leading-[1.3] font-semibold text-white md:text-[20px]">
              {activeMode.title}
            </h3>
            <p className="mt-3 font-sans text-[14px] leading-[1.5] text-[#94A3B8] md:text-[16px]">
              {activeMode.subtitle}
            </p>

            <a
              href={whatsappTopicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-capy-secondary mt-6"
            >
              <MessageCircle size={18} strokeWidth={2} aria-hidden="true" className="text-[#00F5D4]" />
              <span>Tirar dúvida no WhatsApp</span>
            </a>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-8">
            {activeMode.highlights.map((item) => (
              <div key={item.title} className="border-t border-[#242B42] pt-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-[16px] leading-[1.3] font-semibold text-white md:text-[18px]">
                    {item.title}
                  </h3>
                  <span className="shrink-0 rounded-full border border-[#242B42] bg-[#161B2E] px-2.5 py-0.5 font-sans text-[12px] font-medium text-[#00F5D4]">
                    {item.badge}
                  </span>
                </div>
                <p className="mt-2 font-sans text-[14px] leading-[1.5] text-[#94A3B8]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Barra objetiva de confiança */}
        <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-[#242B42] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_METRICS.map((metric) => (
            <div key={metric.label} className="min-w-0">
              <dt className="font-sans text-[12px] font-medium text-[#94A3B8]">{metric.label}</dt>
              <dd className="mt-1 font-display text-[20px] font-bold text-white tabular-nums md:text-[24px]">
                {metric.value}
              </dd>
              <p className="mt-1.5 font-sans text-[14px] leading-[1.5] text-[#94A3B8]">
                {metric.detail}
              </p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
