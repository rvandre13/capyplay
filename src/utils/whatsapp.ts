import { CAPYPLAY_CONFIG } from '../config/capyplay';
import { getAttributionTag } from './tracking';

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
  const attribution = getAttributionTag();
  const fullMessage = attribution ? `${message}\n\n[Origem: ${attribution}]` : message;
  return `https://wa.me/${CAPYPLAY_CONFIG.whatsappNumber}?text=${encodeURIComponent(fullMessage)}`;
}
