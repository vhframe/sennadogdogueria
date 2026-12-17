import { SITE_CONFIG_LIMITS, type SiteConfig } from '../types/siteConfig';

export function buildWhatsappUrl(phone: string, message: string): string {
  const cleanDigits = phone.replace(/\D/g, '');
  const encodedMsg = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanDigits}?text=${encodedMsg}`;
}

export function formatBrazilianPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 13 && digits.startsWith('55')) {
    const ddd = digits.slice(2, 4);
    const part1 = digits.slice(4, 9);
    const part2 = digits.slice(9, 13);
    return `(${ddd}) ${part1}-${part2}`;
  }
  if (digits.length === 12 && digits.startsWith('55')) {
    const ddd = digits.slice(2, 4);
    const part1 = digits.slice(4, 8);
    const part2 = digits.slice(8, 12);
    return `(${ddd}) ${part1}-${part2}`;
  }
  return phone;
}

export function sanitizeUrl(raw: string, fallback: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return fallback;
  }
  return fallback;
}

export function sanitizeSiteConfigForSave(
  draft: SiteConfig,
  defaults: SiteConfig
): { sanitized: SiteConfig; errors: string[] } {
  const errors: string[] = [];

  const clampStr = (val: string, max: number, min: number, label: string): string => {
    const trimmed = val.trim();
    if (trimmed.length < min) {
      errors.push(`${label} não pode ficar vazio.`);
    }
    return trimmed.slice(0, max);
  };

  const w1 = draft.whatsapp1Number.replace(/\D/g, '').slice(0, SITE_CONFIG_LIMITS.whatsappNumberMax);
  const w2 = draft.whatsapp2Number.replace(/\D/g, '').slice(0, SITE_CONFIG_LIMITS.whatsappNumberMax);

  if (!SITE_CONFIG_LIMITS.phonePattern.test(w1)) {
    errors.push('WhatsApp 1 deve conter apenas números (10 a 15 dígitos, ex: 5517991747057).');
  }
  if (!SITE_CONFIG_LIMITS.phonePattern.test(w2)) {
    errors.push('WhatsApp 2 deve conter apenas números (10 a 15 dígitos, ex: 5517992147047).');
  }

  const galleryImages = draft.galleryImages
    .map((u) => sanitizeUrl(u, ''))
    .filter((u) => u.length > 0 && u.length <= SITE_CONFIG_LIMITS.heroImageUrl)
    .slice(0, SITE_CONFIG_LIMITS.galleryMaxItems);

  const sanitized: SiteConfig = {
    brandName: clampStr(draft.brandName, SITE_CONFIG_LIMITS.brandName, 1, 'Nome da marca'),
    unitName: clampStr(draft.unitName, SITE_CONFIG_LIMITS.unitName, 1, 'Unidade'),
    logoUrl: sanitizeUrl(draft.logoUrl, defaults.logoUrl).slice(0, SITE_CONFIG_LIMITS.logoUrl),
    heroTitle: clampStr(draft.heroTitle, SITE_CONFIG_LIMITS.heroTitle, 1, 'Frase principal'),
    heroSubtitle: clampStr(draft.heroSubtitle, SITE_CONFIG_LIMITS.heroSubtitle, 1, 'Subtítulo'),
    promoText: draft.promoText.trim().slice(0, SITE_CONFIG_LIMITS.promoText),
    heroImageUrl: sanitizeUrl(draft.heroImageUrl, defaults.heroImageUrl).slice(
      0,
      SITE_CONFIG_LIMITS.heroImageUrl
    ),
    galleryImages,
    menuUrl: sanitizeUrl(draft.menuUrl, defaults.menuUrl).slice(0, SITE_CONFIG_LIMITS.menuUrl),
    menuButtonLabel: clampStr(
      draft.menuButtonLabel,
      SITE_CONFIG_LIMITS.menuButtonLabel,
      1,
      'Texto do botão Cardápio'
    ),
    whatsapp1Number: w1,
    whatsapp1Label: clampStr(
      draft.whatsapp1Label,
      SITE_CONFIG_LIMITS.whatsappLabel,
      1,
      'Rótulo do WhatsApp 1'
    ),
    whatsapp2Number: w2,
    whatsapp2Label: clampStr(
      draft.whatsapp2Label,
      SITE_CONFIG_LIMITS.whatsappLabel,
      1,
      'Rótulo do WhatsApp 2'
    ),
    whatsappMessage: clampStr(
      draft.whatsappMessage,
      SITE_CONFIG_LIMITS.whatsappMessage,
      1,
      'Mensagem automática do WhatsApp'
    ),
    addressText: clampStr(draft.addressText, SITE_CONFIG_LIMITS.addressText, 1, 'Endereço'),
    openingHours: draft.openingHours.trim().slice(0, SITE_CONFIG_LIMITS.openingHours),
    locationUrl: sanitizeUrl(draft.locationUrl, defaults.locationUrl).slice(
      0,
      SITE_CONFIG_LIMITS.locationUrl
    ),
    locationButtonLabel: clampStr(
      draft.locationButtonLabel,
      SITE_CONFIG_LIMITS.locationButtonLabel,
      1,
      'Rótulo do botão Localização'
    ),
    instagramUrl: sanitizeUrl(draft.instagramUrl, defaults.instagramUrl).slice(
      0,
      SITE_CONFIG_LIMITS.instagramUrl
    ),
    instagramHandle: clampStr(
      draft.instagramHandle,
      SITE_CONFIG_LIMITS.instagramHandle,
      1,
      'Arroba do Instagram'
    ),
    instagramButtonLabel: clampStr(
      draft.instagramButtonLabel,
      SITE_CONFIG_LIMITS.instagramButtonLabel,
      1,
      'Rótulo do botão Instagram'
    ),
    footerText: clampStr(draft.footerText, SITE_CONFIG_LIMITS.footerText, 1, 'Texto do rodapé'),
    showPromoBanner: Boolean(draft.showPromoBanner),
    showMenuButton: Boolean(draft.showMenuButton),
    showWhatsapp1Button: Boolean(draft.showWhatsapp1Button),
    showWhatsapp2Button: Boolean(draft.showWhatsapp2Button),
    showLocationButton: Boolean(draft.showLocationButton),
    showInstagramButton: Boolean(draft.showInstagramButton),
    showFloatingWhatsapp: Boolean(draft.showFloatingWhatsapp),
  };

  return { sanitized, errors };
}
