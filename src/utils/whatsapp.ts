import { CAPYPLAY_CONFIG } from '../config/capyplay';

const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatBRL(value: number): string {
  return brlFormatter.format(value).replace(/\s/g, '\u00A0');
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${CAPYPLAY_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
