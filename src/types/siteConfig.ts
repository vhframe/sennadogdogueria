export interface SiteConfig {
  brandName: string;
  unitName: string;
  logoUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  promoText: string;
  heroImageUrl: string;
  galleryImages: string[];
  menuUrl: string;
  menuButtonLabel: string;
  whatsapp1Number: string;
  whatsapp1Label: string;
  whatsapp2Number: string;
  whatsapp2Label: string;
  whatsappMessage: string;
  addressText: string;
  openingHours: string;
  locationUrl: string;
  locationButtonLabel: string;
  instagramUrl: string;
  instagramHandle: string;
  instagramButtonLabel: string;
  footerText: string;
  showPromoBanner: boolean;
  showMenuButton: boolean;
  showWhatsapp1Button: boolean;
  showWhatsapp2Button: boolean;
  showLocationButton: boolean;
  showInstagramButton: boolean;
  showFloatingWhatsapp: boolean;
}

export interface SiteConfigRecord extends SiteConfig {
  updatedAt?: unknown;
  updatedBy?: string;
}

export const SITE_CONFIG_LIMITS = {
  brandName: 80,
  unitName: 80,
  logoUrl: 500,
  heroTitle: 140,
  heroSubtitle: 220,
  promoText: 140,
  heroImageUrl: 500,
  galleryMaxItems: 6,
  menuUrl: 500,
  menuButtonLabel: 60,
  whatsappNumberMin: 10,
  whatsappNumberMax: 15,
  whatsappLabel: 60,
  whatsappMessage: 240,
  addressText: 180,
  openingHours: 100,
  locationUrl: 500,
  locationButtonLabel: 60,
  instagramUrl: 500,
  instagramHandle: 60,
  instagramButtonLabel: 60,
  footerText: 160,
  phonePattern: /^[0-9]{10,15}$/,
} as const;
