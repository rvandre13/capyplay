import { CAPYPLAY_CONFIG } from '../config/capyplay';

interface CapyLogoProps {
  compact?: boolean;
}

export function CapyLogo({ compact = false }: CapyLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 py-1">
      <img
        src="/assets/capyplay-mark.png"
        alt=""
        aria-hidden="true"
        width={compact ? 32 : 38}
        height={compact ? 32 : 38}
        className={compact ? 'h-8 w-8 shrink-0 object-contain' : 'h-[38px] w-[38px] shrink-0 object-contain'}
      />
      <span
        translate="no"
        className="font-display text-[22px] leading-none font-bold tracking-[-0.02em]"
      >
        <span className="text-[#FF6600]">Capy</span>
        <span className="text-[#FFFFFF]">Play</span>
      </span>
      <span className="sr-only">{CAPYPLAY_CONFIG.brandName}</span>
    </span>
  );
}
