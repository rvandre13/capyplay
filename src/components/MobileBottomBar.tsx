import { Layers, MessageCircle, Tv } from 'lucide-react';
import { CAPYPLAY_CONFIG } from '../config/capyplay';
import { scrollToSection } from '../utils/scroll';
import { trackWhatsAppLead } from '../utils/tracking';
import { buildWhatsAppLink } from '../utils/whatsapp';

export function MobileBottomBar() {
  const quickWhatsappUrl = buildWhatsAppLink(
    `Olá! Vim pelo site da ${CAPYPLAY_CONFIG.brandName} no celular e quero testar por ${CAPYPLAY_CONFIG.trialHours} horas grátis.`,
  );

  return (
    <nav
      aria-label="Ações rápidas no celular"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#242B42] bg-[#161B2E] pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="mx-auto flex h-[64px] max-w-[1440px] items-center justify-between gap-3 px-4">
        <a
          href="#planos"
          onClick={(event) => scrollToSection(event, '#planos')}
          className="inline-flex min-h-[44px] flex-col items-center justify-center gap-0.5 px-2 font-sans text-[12px] font-medium text-[#94A3B8] transition-colors hover:text-white"
        >
          <Layers size={20} strokeWidth={2} aria-hidden="true" className="text-[#00F5D4]" />
          <span>Planos</span>
        </a>

        <a
          href="#aparelhos"
          onClick={(event) => scrollToSection(event, '#aparelhos')}
          className="inline-flex min-h-[44px] flex-col items-center justify-center gap-0.5 px-2 font-sans text-[12px] font-medium text-[#94A3B8] transition-colors hover:text-white"
        >
          <Tv size={20} strokeWidth={2} aria-hidden="true" className="text-[#00F5D4]" />
          <span>Aparelhos</span>
        </a>

        <a
          href={quickWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppLead({ placement: 'mobile-bottom-bar' })}
          className="btn-capy-primary flex-1 py-2.5 text-[13px]"
        >
          <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
