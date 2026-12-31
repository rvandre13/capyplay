import { useEffect, useState } from 'react';
import { Menu, Play, X } from 'lucide-react';
import { CAPYPLAY_CONFIG } from '../config/capyplay';
import { scrollToSection } from '../utils/scroll';
import { trackWhatsAppLead } from '../utils/tracking';
import { buildWhatsAppLink } from '../utils/whatsapp';
import { CapyLogo } from './CapyLogo';

const NAV_ITEMS = [
  { href: '#planos', label: 'Planos' },
  { href: '#aparelhos', label: 'Aparelhos' },
  { href: '#duvidas', label: 'Dúvidas' },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#planos');

  useEffect(() => {
    const sectionIds = ['planos', 'aparelhos', 'duvidas'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const headerTrialUrl = buildWhatsAppLink(
    `Olá! Vim pelo site da ${CAPYPLAY_CONFIG.brandName} e quero começar com as ${CAPYPLAY_CONFIG.trialHours} horas de teste grátis.`,
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#242B42] bg-[#0B0D17]/88 backdrop-blur-md">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#FF6600] focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-bold focus:text-white"
      >
        Pular para o conteúdo principal
      </a>

      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#topo"
          onClick={(event) => scrollToSection(event, '#topo')}
          aria-label="CapyPlay — Voltar ao início"
          className="rounded-lg pr-2 transition-opacity hover:opacity-90"
        >
          <CapyLogo />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const isCurrent = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => scrollToSection(event, item.href)}
                aria-current={isCurrent ? 'location' : undefined}
                className={`font-sans text-[15px] font-medium transition-colors ${
                  isCurrent ? 'text-[#FF6600]' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <a
            href={headerTrialUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppLead({ placement: 'header-trial' })}
            className="btn-capy-primary"
          >
            <Play size={16} strokeWidth={2} aria-hidden="true" />
            <span>Testar {CAPYPLAY_CONFIG.trialHours}h grátis</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="menu-navegacao-mobile"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[#242B42] bg-[#161B2E] text-white transition-colors hover:border-[#00F5D4] md:hidden"
        >
          {menuOpen ? (
            <X size={20} strokeWidth={2} aria-hidden="true" />
          ) : (
            <Menu size={20} strokeWidth={2} aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen ? (
        <div
          id="menu-navegacao-mobile"
          className="animate-content-swap border-t border-[#242B42] bg-[#161B2E] px-4 py-4 md:hidden"
        >
          <nav aria-label="Menu móvel" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => {
                  setMenuOpen(false);
                  scrollToSection(event, item.href);
                }}
                className="rounded-lg px-3 py-3 font-sans text-base font-medium text-white transition-colors hover:bg-[#0B0D17] hover:text-[#FF6600]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 border-t border-[#242B42] pt-4">
            <a
              href={headerTrialUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setMenuOpen(false);
                trackWhatsAppLead({ placement: 'mobile-menu-trial' });
              }}
              className="btn-capy-primary w-full"
            >
              <Play size={16} strokeWidth={2} aria-hidden="true" />
              <span>Testar {CAPYPLAY_CONFIG.trialHours}h grátis</span>
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
