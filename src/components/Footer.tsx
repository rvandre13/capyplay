import { CAPYPLAY_CONFIG } from '../config/capyplay';
import { scrollToSection } from '../utils/scroll';
import { CapyLogo } from './CapyLogo';

export function Footer() {
  return (
    <footer className="border-t border-[#242B42] bg-[#0B0D17] pt-10 pb-24 md:pb-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <CapyLogo compact />
            <p className="mt-2 font-sans text-[14px] text-[#94A3B8]">
              {CAPYPLAY_CONFIG.supportSchedule}.
            </p>
          </div>

          <nav aria-label="Links do rodapé" className="flex flex-wrap gap-6 font-sans text-[14px]">
            <a
              href="#planos"
              onClick={(event) => scrollToSection(event, '#planos')}
              className="text-[#94A3B8] transition-colors hover:text-white"
            >
              Planos
            </a>
            <a
              href="#aparelhos"
              onClick={(event) => scrollToSection(event, '#aparelhos')}
              className="text-[#94A3B8] transition-colors hover:text-white"
            >
              Aparelhos
            </a>
            <a
              href="#duvidas"
              onClick={(event) => scrollToSection(event, '#duvidas')}
              className="text-[#94A3B8] transition-colors hover:text-white"
            >
              Dúvidas
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[#242B42] pt-6 font-sans text-[12px] text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 <span translate="no">{CAPYPLAY_CONFIG.brandName}</span>. Todos os direitos
            reservados.
          </p>
          <p>Atendimento: {CAPYPLAY_CONFIG.whatsappDisplay}</p>
        </div>
      </div>
    </footer>
  );
}
