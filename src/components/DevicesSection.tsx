import {
  Clock,
  Laptop,
  Settings2,
  Smartphone,
  Tv,
  TvMinimalPlay,
} from 'lucide-react';
import {
  CAPYPLAY_CONFIG,
  DEVICE_OPTIONS,
  ONBOARDING_STEPS,
  type DeviceId,
} from '../config/capyplay';
import { trackWhatsAppLead } from '../utils/tracking';
import { buildWhatsAppLink } from '../utils/whatsapp';

interface DevicesSectionProps {
  selectedDeviceId: DeviceId;
  onSelectDevice: (deviceId: DeviceId) => void;
}

const DEVICE_ICON_MAP: Record<DeviceId, typeof Tv> = {
  'smart-tv': Tv,
  'tv-box': TvMinimalPlay,
  celular: Smartphone,
  computador: Laptop,
};

export function DevicesSection({ selectedDeviceId, onSelectDevice }: DevicesSectionProps) {
  const activeDevice =
    DEVICE_OPTIONS.find((item) => item.id === selectedDeviceId) ?? DEVICE_OPTIONS[0];

  const deviceSetupUrl = buildWhatsAppLink(
    `Olá! Quero configurar a ${CAPYPLAY_CONFIG.brandName} no meu aparelho (${activeDevice.label} — ${activeDevice.headline}). Pode me ajudar?`,
  );

  return (
    <section id="aparelhos" className="border-b border-[#242B42] bg-[#0B0D17] py-12 md:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[20px] leading-[1.25] font-bold text-white md:text-[24px]">
              Roda nas telas que você já tem em casa
            </h2>
            <p className="mt-2 font-sans text-[14px] leading-[1.5] text-[#94A3B8] md:text-[16px]">
              Selecione seu aparelho para ver como funciona. Se precisar de ajuda na instalação, a
              nossa equipe orienta passo a passo.
            </p>

            <div
              role="tablist"
              aria-label="Selecione o aparelho compatível"
              className="mt-6 grid grid-cols-2 gap-3"
            >
              {DEVICE_OPTIONS.map((device, index) => {
                const Icon = DEVICE_ICON_MAP[device.id];
                const isSelected = device.id === activeDevice.id;
                return (
                  <button
                    key={device.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectDevice(device.id)}
                    onKeyDown={(event) => {
                      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                        event.preventDefault();
                        onSelectDevice(DEVICE_OPTIONS[(index + 1) % DEVICE_OPTIONS.length].id);
                      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                        event.preventDefault();
                        onSelectDevice(
                          DEVICE_OPTIONS[
                            (index - 1 + DEVICE_OPTIONS.length) % DEVICE_OPTIONS.length
                          ].id,
                        );
                      }
                    }}
                    className={`flex min-h-[52px] cursor-pointer items-center gap-3 rounded-[12px] border px-4 py-3 text-left font-sans text-[14px] font-medium transition-colors ${
                      isSelected
                        ? 'border-[#FF6600] bg-[#161B2E] text-white'
                        : 'border-[#242B42] bg-[#0B0D17] text-[#94A3B8] hover:border-[#00F5D4] hover:text-white'
                    }`}
                  >
                    <Icon
                      size={20}
                      strokeWidth={2}
                      aria-hidden="true"
                      className={isSelected ? 'shrink-0 text-[#FF6600]' : 'shrink-0 text-[#00F5D4]'}
                    />
                    <span className="truncate">{device.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-[12px] border border-[#242B42] bg-[#161B2E] p-6 sm:p-8">
              <div key={activeDevice.id} className="animate-content-swap">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-[18px] leading-[1.3] font-semibold text-white md:text-[20px]">
                    {activeDevice.headline}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 font-sans text-[12px] font-medium text-[#00F5D4]">
                    <Clock size={16} strokeWidth={2} aria-hidden="true" />
                    <span>{activeDevice.setupTime}</span>
                  </span>
                </div>

                <p className="mt-3 font-sans text-[14px] leading-[1.5] text-[#94A3B8] md:text-[16px]">
                  {activeDevice.description}
                </p>
              </div>

              <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#242B42] pt-6 sm:flex-row sm:items-center">
                <p className="font-sans text-[14px] text-[#94A3B8]">{activeDevice.supportNote}</p>
                <a
                  href={deviceSetupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppLead({ placement: `device-setup-${activeDevice.id}` })}
                  className="btn-capy-secondary shrink-0"
                >
                  <Settings2
                    size={18}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="text-[#00F5D4]"
                  />
                  <span>Configurar</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Sequência real em 3 passos */}
        <div className="mt-12 border-t border-[#242B42] pt-12">
          <h2 className="font-display text-[20px] leading-[1.25] font-bold text-white md:text-[24px]">
            Como funciona do primeiro contato até dar o play
          </h2>

          <ol className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {ONBOARDING_STEPS.map((step) => (
              <li key={step.number} className="border-t border-[#242B42] pt-5">
                <span className="font-display text-[24px] leading-none font-bold text-[#FF6600] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-[16px] leading-[1.3] font-semibold text-white md:text-[18px]">
                  {step.title}
                </h3>
                <p className="mt-2 font-sans text-[14px] leading-[1.5] text-[#94A3B8]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
