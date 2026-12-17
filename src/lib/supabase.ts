import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { DEFAULT_SITE_CONFIG } from '../data/defaultConfig';
import type { SiteConfig } from '../types/siteConfig';
import { sanitizeUrl } from '../utils/validation';

function isValidHttpUrl(value: string | undefined): value is string {
  if (!value) return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

const rawUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const rawPublishableKey =
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ||
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined);

// Guard: never allow a Supabase secret key (sb_secret_*) to initialize a browser client
const isSafePublicKey =
  Boolean(rawPublishableKey) && !rawPublishableKey!.trim().startsWith('sb_secret_');

export const isSupabaseConfigured = isValidHttpUrl(rawUrl) && isSafePublicKey;

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(rawUrl!.trim(), rawPublishableKey!.trim(), {
      auth: { persistSession: false },
    })
  : null;

interface PortfolioConfigRow {
  id: string;
  brand_name: string | null;
  unit_name: string | null;
  logo_url: string | null;
  hero_title: string | null;
  hero_subtitle: string | null;
  promo_text: string | null;
  hero_image_url: string | null;
  gallery_images: string[] | null;
  menu_url: string | null;
  menu_button_label: string | null;
  whatsapp_1_number: string | null;
  whatsapp_1_label: string | null;
  whatsapp_2_number: string | null;
  whatsapp_2_label: string | null;
  whatsapp_message: string | null;
  address_text: string | null;
  opening_hours: string | null;
  location_url: string | null;
  location_button_label: string | null;
  instagram_url: string | null;
  instagram_handle: string | null;
  instagram_button_label: string | null;
  footer_text: string | null;
  show_promo_banner: boolean | null;
  show_menu_button: boolean | null;
  show_whatsapp_1_button: boolean | null;
  show_whatsapp_2_button: boolean | null;
  show_location_button: boolean | null;
  show_instagram_button: boolean | null;
  show_floating_whatsapp: boolean | null;
}

export async function fetchPortfolioConfig(): Promise<SiteConfig> {
  if (!supabase) return DEFAULT_SITE_CONFIG;

  try {
    const { data, error } = await supabase
      .from('portfolio_config')
      .select('*')
      .eq('id', 'main')
      .maybeSingle<PortfolioConfigRow>();

    if (error || !data) {
      return DEFAULT_SITE_CONFIG;
    }

    const sanitizedGallery = Array.isArray(data.gallery_images)
      ? data.gallery_images
          .map((u) => sanitizeUrl(u, ''))
          .filter((u) => u.length > 0)
          .slice(0, 6)
      : DEFAULT_SITE_CONFIG.galleryImages;

    return {
      brandName: data.brand_name?.trim() || DEFAULT_SITE_CONFIG.brandName,
      unitName: data.unit_name?.trim() || DEFAULT_SITE_CONFIG.unitName,
      logoUrl: sanitizeUrl(data.logo_url ?? '', DEFAULT_SITE_CONFIG.logoUrl),
      heroTitle: data.hero_title?.trim() || DEFAULT_SITE_CONFIG.heroTitle,
      heroSubtitle: data.hero_subtitle?.trim() || DEFAULT_SITE_CONFIG.heroSubtitle,
      promoText: data.promo_text?.trim() ?? DEFAULT_SITE_CONFIG.promoText,
      heroImageUrl: sanitizeUrl(data.hero_image_url ?? '', DEFAULT_SITE_CONFIG.heroImageUrl),
      galleryImages:
        sanitizedGallery.length > 0 ? sanitizedGallery : DEFAULT_SITE_CONFIG.galleryImages,
      menuUrl: sanitizeUrl(data.menu_url ?? '', DEFAULT_SITE_CONFIG.menuUrl),
      menuButtonLabel: data.menu_button_label?.trim() || DEFAULT_SITE_CONFIG.menuButtonLabel,
      whatsapp1Number:
        data.whatsapp_1_number?.replace(/\D/g, '') || DEFAULT_SITE_CONFIG.whatsapp1Number,
      whatsapp1Label: data.whatsapp_1_label?.trim() || DEFAULT_SITE_CONFIG.whatsapp1Label,
      whatsapp2Number:
        data.whatsapp_2_number?.replace(/\D/g, '') || DEFAULT_SITE_CONFIG.whatsapp2Number,
      whatsapp2Label: data.whatsapp_2_label?.trim() || DEFAULT_SITE_CONFIG.whatsapp2Label,
      whatsappMessage: data.whatsapp_message?.trim() || DEFAULT_SITE_CONFIG.whatsappMessage,
      addressText: data.address_text?.trim() || DEFAULT_SITE_CONFIG.addressText,
      openingHours: data.opening_hours?.trim() || DEFAULT_SITE_CONFIG.openingHours,
      locationUrl: sanitizeUrl(data.location_url ?? '', DEFAULT_SITE_CONFIG.locationUrl),
      locationButtonLabel:
        data.location_button_label?.trim() || DEFAULT_SITE_CONFIG.locationButtonLabel,
      instagramUrl: sanitizeUrl(data.instagram_url ?? '', DEFAULT_SITE_CONFIG.instagramUrl),
      instagramHandle: data.instagram_handle?.trim() || DEFAULT_SITE_CONFIG.instagramHandle,
      instagramButtonLabel:
        data.instagram_button_label?.trim() || DEFAULT_SITE_CONFIG.instagramButtonLabel,
      footerText: data.footer_text?.trim() || DEFAULT_SITE_CONFIG.footerText,
      showPromoBanner: data.show_promo_banner ?? DEFAULT_SITE_CONFIG.showPromoBanner,
      showMenuButton: data.show_menu_button ?? DEFAULT_SITE_CONFIG.showMenuButton,
      showWhatsapp1Button:
        data.show_whatsapp_1_button ?? DEFAULT_SITE_CONFIG.showWhatsapp1Button,
      showWhatsapp2Button:
        data.show_whatsapp_2_button ?? DEFAULT_SITE_CONFIG.showWhatsapp2Button,
      showLocationButton: data.show_location_button ?? DEFAULT_SITE_CONFIG.showLocationButton,
      showInstagramButton:
        data.show_instagram_button ?? DEFAULT_SITE_CONFIG.showInstagramButton,
      showFloatingWhatsapp:
        data.show_floating_whatsapp ?? DEFAULT_SITE_CONFIG.showFloatingWhatsapp,
    };
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}
