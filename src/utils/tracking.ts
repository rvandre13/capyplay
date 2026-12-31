/**
 * Rastreamento de campanhas (UTMs), Meta Pixel e Google Analytics 4 (GA4).
 * Carrega scripts externos apenas quando os IDs estão configurados via variáveis VITE_*.
 */

const ATTRIBUTION_STORAGE_KEY = 'capyplay_attribution_v1';

export interface CampaignAttribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  click_source?: string;
}

export interface WhatsAppLeadPayload {
  placement: string;
  planName?: string;
  cycle?: string;
  value?: number;
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;

function readUrlAttribution(): CampaignAttribution | null {
  if (typeof window === 'undefined') return null;

  const params = new URLSearchParams(window.location.search);
  const attribution: CampaignAttribution = {};

  const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
  for (const key of utmKeys) {
    const val = params.get(key)?.trim();
    if (val) attribution[key] = val.slice(0, 64);
  }

  if (!attribution.utm_source) {
    if (params.has('fbclid')) attribution.click_source = 'meta-ads';
    else if (params.has('gclid')) attribution.click_source = 'google-ads';
    else if (params.has('ttclid')) attribution.click_source = 'tiktok-ads';
  }

  return Object.keys(attribution).length > 0 ? attribution : null;
}

export function captureCampaignAttribution(): CampaignAttribution | null {
  if (typeof window === 'undefined') return null;

  const fromUrl = readUrlAttribution();
  if (fromUrl) {
    try {
      window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(fromUrl));
    } catch {
      // Ignora erro de storage em modo privado restrito
    }
    return fromUrl;
  }

  try {
    const cached = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (cached) {
      return JSON.parse(cached) as CampaignAttribution;
    }
  } catch {
    // Ignora erro de leitura
  }

  return null;
}

export function getAttributionTag(): string | null {
  const data = captureCampaignAttribution();
  if (!data) return null;

  const parts = [
    data.utm_source ?? data.click_source,
    data.utm_campaign,
    data.utm_content,
  ].filter((part): part is string => Boolean(part));

  if (parts.length === 0) return null;
  return parts.join(' / ');
}

function loadMetaPixel(pixelId: string) {
  if (typeof window === 'undefined' || window.fbq) return;

  const fbqFn = function (...args: unknown[]) {
    (fbqFn as unknown as { queue: unknown[][] }).queue.push(args);
  } as unknown as ((...args: unknown[]) => void) & {
    queue: unknown[][];
    loaded: boolean;
    version: string;
    push: (...args: unknown[]) => void;
  };

  fbqFn.queue = [];
  fbqFn.loaded = true;
  fbqFn.version = '2.0';
  fbqFn.push = fbqFn;

  window.fbq = fbqFn;
  window._fbq = fbqFn;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');
}

function loadGoogleAnalytics(measurementId: string) {
  if (typeof window === 'undefined' || window.gtag) return;

  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function (...args: unknown[]) {
    window.dataLayer?.push(args);
  };

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);

  window.gtag('js', new Date());
  window.gtag('config', measurementId);
}

export function initTracking() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  captureCampaignAttribution();

  const metaPixelId = import.meta.env.VITE_META_PIXEL_ID?.trim();
  const gaMeasurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();

  if (metaPixelId) {
    loadMetaPixel(metaPixelId);
  }

  if (gaMeasurementId) {
    loadGoogleAnalytics(gaMeasurementId);
  }
}

export function trackWhatsAppLead({ placement, planName, cycle, value }: WhatsAppLeadPayload) {
  if (typeof window === 'undefined') return;

  const attribution = captureCampaignAttribution();
  const contentName = planName ? `${planName}${cycle ? ` (${cycle})` : ''}` : placement;

  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Contact', {
      content_name: contentName,
      content_category: placement,
      ...(typeof value === 'number' ? { value, currency: 'BRL' } : {}),
    });

    if (planName && typeof value === 'number') {
      window.fbq('track', 'InitiateCheckout', {
        content_name: contentName,
        value,
        currency: 'BRL',
      });
    }
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead', {
      event_category: 'whatsapp',
      event_label: contentName,
      placement,
      plan_name: planName,
      billing_cycle: cycle,
      ...(typeof value === 'number' ? { value, currency: 'BRL' } : {}),
      ...(attribution?.utm_source ? { utm_source: attribution.utm_source } : {}),
      ...(attribution?.utm_campaign ? { utm_campaign: attribution.utm_campaign } : {}),
    });
  }
}
