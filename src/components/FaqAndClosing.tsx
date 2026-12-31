import { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle, Play } from 'lucide-react';
import { CAPYPLAY_CONFIG, FAQ_ENTRIES } from '../config/capyplay';
import { scrollToSection } from '../utils/scroll';
import { trackWhatsAppLead } from '../utils/tracking';
import { buildWhatsAppLink } from '../utils/whatsapp';

export function FaqAndClosing() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ENTRIES[0].id);

  const supportUrl = buildWhatsAppLink(
    `Olá! Estou no site da ${CAPYPLAY_CONFIG.brandName} e gostaria de tirar uma dúvida.`,
  );

  const closingTrialUrl = buildWhatsAppLink(
    `Olá! Quero falar com o atendimento da ${CAPYPLAY_CONFIG.brandName} para testar por ${CAPYPLAY_CONFIG.trialHours} horas grátis e conhecer os planos.`,
  );

  return (
    <section id="duvidas" className="bg-[#0B0D17] py-12 md:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[20px] leading-[1.25] font-bold text-white md:text-[24px]">
              Dúvidas frequentes
            </h2>
            <p className="mt-2 font-sans text-[14px] leading-[1.5] text-[#94A3B8] md:text-[16px]">
              Tudo explicado com transparência antes de você começar seu teste.
            </p>
            <div className="mt-6 border-t border-[#242B42] pt-6">
              <p className="font-sans text-[14px] text-[#94A3B8]">
                {CAPYPLAY_CONFIG.supportSchedule}.
              </p>
              <a
                href={supportUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppLead({ placement: 'faq-support' })}
                className="mt-3 inline-flex items-center gap-2 font-sans text-[14px] font-medium text-[#00F5D4] underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                <HelpCircle size={16} strokeWidth={2} aria-hidden="true" />
                <span>Tirar outra dúvida</span>
              </a>
            </div>
          </div>

          <div className="divide-y divide-[#242B42] border-y border-[#242B42] lg:col-span-8">
            {FAQ_ENTRIES.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;
              return (
                <div key={item.id}>
                  <h3 className="font-display">
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId((current) => (current === item.id ? null : item.id))}
                      className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-[16px] font-semibold text-white transition-colors hover:text-[#FF9500] md:text-[18px]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        size={20}
                        strokeWidth={2}
                        aria-hidden="true"
                        className={`shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#FF6600]' : 'text-[#94A3B8]'
                        }`}
                      />
                    </button>
                  </h3>

                  {isOpen ? (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="animate-content-swap pb-5 pr-8 font-sans text-[14px] leading-[1.5] text-[#94A3B8] md:text-[16px]"
                    >
                      {item.answer}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bloco final de confiança com mascote */}
        <div className="mt-14 overflow-hidden rounded-[16px] border border-[#242B42] bg-[#161B2E] p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex justify-center lg:col-span-4">
              <img
                src="/assets/mascot-cool.png"
                alt="Mascote capivara da CapyPlay fazendo sinal de paz e amor com fones no pescoço"
                width={640}
                height={497}
                loading="lazy"
                className="h-auto max-h-[210px] w-auto object-contain"
              />
            </div>

            <div className="lg:col-span-8">
              <h2 className="font-display text-[20px] leading-[1.25] font-bold text-white md:text-[24px]">
                Atendimento humano do teste de {CAPYPLAY_CONFIG.trialHours}&nbsp;horas ao suporte
                diário
              </h2>
              <p className="mt-3 max-w-[54ch] font-sans text-[14px] leading-[1.5] text-[#94A3B8] md:text-[16px]">
                Nada de formulário comprido ou espera sem resposta. Fale com a equipe da CapyPlay
                no WhatsApp, peça suas {CAPYPLAY_CONFIG.trialHours}&nbsp;horas grátis e comece a
                assistir hoje mesmo.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={closingTrialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppLead({ placement: 'closing-whatsapp' })}
                  className="btn-capy-primary"
                >
                  <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
                  <span>Falar no WhatsApp</span>
                </a>

                <a
                  href="#planos"
                  onClick={(event) => scrollToSection(event, '#planos')}
                  className="btn-capy-secondary"
                >
                  <Play size={18} strokeWidth={2} aria-hidden="true" className="text-[#00F5D4]" />
                  <span>Rever planos</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
