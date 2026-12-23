import { useEffect, useState } from 'react';
import { DevicesSection } from './components/DevicesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FaqAndClosing } from './components/FaqAndClosing';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroStage } from './components/HeroStage';
import { MobileBottomBar } from './components/MobileBottomBar';
import { PlansSection } from './components/PlansSection';
import type { BillingCycleId, DeviceId, ExperienceModeId } from './config/capyplay';

const VALID_MODES = new Set<ExperienceModeId>(['sofa-ao-vivo', 'maratona', 'esportes-live']);
const VALID_CYCLES = new Set<BillingCycleId>(['mensal', 'trimestral', 'semestral', 'anual']);
const VALID_DEVICES = new Set<DeviceId>(['smart-tv', 'tv-box', 'celular', 'computador']);

function readInitialUrlState() {
  if (typeof window === 'undefined') {
    return {
      mode: 'sofa-ao-vivo' as ExperienceModeId,
      cycle: 'trimestral' as BillingCycleId,
      device: 'smart-tv' as DeviceId,
    };
  }

  const params = new URLSearchParams(window.location.search);
  const mode = params.get('modo') as ExperienceModeId | null;
  const cycle = params.get('ciclo') as BillingCycleId | null;
  const device = params.get('aparelho') as DeviceId | null;

  return {
    mode: mode && VALID_MODES.has(mode) ? mode : ('sofa-ao-vivo' as ExperienceModeId),
    cycle: cycle && VALID_CYCLES.has(cycle) ? cycle : ('trimestral' as BillingCycleId),
    device: device && VALID_DEVICES.has(device) ? device : ('smart-tv' as DeviceId),
  };
}

export default function App() {
  const [initialState] = useState(readInitialUrlState);
  const [activeModeId, setActiveModeId] = useState<ExperienceModeId>(initialState.mode);
  const [billingCycleId, setBillingCycleId] = useState<BillingCycleId>(initialState.cycle);
  const [selectedDeviceId, setSelectedDeviceId] = useState<DeviceId>(initialState.device);

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('modo', activeModeId);
    url.searchParams.set('ciclo', billingCycleId);
    url.searchParams.set('aparelho', selectedDeviceId);
    window.history.replaceState(null, '', url.toString());
  }, [activeModeId, billingCycleId, selectedDeviceId]);

  return (
    <div className="min-h-dvh bg-[#0B0D17] text-white">
      <Header />

      <main id="conteudo-principal">
        <HeroStage activeModeId={activeModeId} onSelectMode={setActiveModeId} />

        <ExperienceSection activeModeId={activeModeId} onSelectMode={setActiveModeId} />

        <PlansSection billingCycleId={billingCycleId} onSelectCycle={setBillingCycleId} />

        <DevicesSection
          selectedDeviceId={selectedDeviceId}
          onSelectDevice={setSelectedDeviceId}
        />

        <FaqAndClosing />
      </main>

      <Footer />
      <MobileBottomBar />
    </div>
  );
}
