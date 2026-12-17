import type { SiteConfig } from '../types/siteConfig';

export interface AssetPreset {
  id: string;
  label: string;
  category: 'logo' | 'hotdog' | 'burger';
  url: string;
}

export const OFFICIAL_ASSET_LIBRARY: AssetPreset[] = [
  {
    id: 'logo-oficial',
    label: 'Logotipo Oficial Senna Dog',
    category: 'logo',
    url: '/assets/aistudio/images__5__8247e6bb.jpeg',
  },
  {
    id: 'dog-classico',
    label: 'Hot Dog Prensado Clássico',
    category: 'hotdog',
    url: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_19.536.16_fcad7a96.jpeg',
  },
  {
    id: 'burger-suco',
    label: 'Burger Artesanal + Fritas',
    category: 'burger',
    url: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_19.5sada6.16_78af88f6.jpeg',
  },
  {
    id: 'dog-cremoso',
    label: 'Hot Dog Cheddar Cremoso',
    category: 'hotdog',
    url: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_319.56.16_b66d688f.jpeg',
  },
  {
    id: 'combo-duplo',
    label: 'Combo Duplo Bacon & Doritos',
    category: 'burger',
    url: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_19.56.16_92574b11.jpeg',
  },
  {
    id: 'dog-salada',
    label: 'Hot Dog Especial com Alface',
    category: 'hotdog',
    url: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_19.56.16sda_3905d191.jpeg',
  },
];

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brandName: 'Senna Dog Dogueria',
  unitName: 'Unidade Vetorazzo',
  logoUrl: '/assets/aistudio/images__5__8247e6bb.jpeg',
  heroTitle: 'O SEU HOT DOG FAVORITO ESTÁ AQUI!',
  heroSubtitle: 'Hot dogs prensados e hambúrgueres artesanais, quentinhos e recheados de sabor!',
  promoText: 'Hot Dogs Prensados & Hambúrgueres Artesanais na Unidade Vetorazzo!',
  heroImageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_19.536.16_fcad7a96.jpeg',
  galleryImages: [
    '/assets/aistudio/WhatsApp_Image_2026-12-16_at_19.536.16_fcad7a96.jpeg',
    '/assets/aistudio/WhatsApp_Image_2026-12-16_at_19.5sada6.16_78af88f6.jpeg',
    '/assets/aistudio/WhatsApp_Image_2026-12-16_at_319.56.16_b66d688f.jpeg',
    '/assets/aistudio/WhatsApp_Image_2026-12-16_at_19.56.16_92574b11.jpeg',
    '/assets/aistudio/WhatsApp_Image_2026-12-16_at_19.56.16sda_3905d191.jpeg',
  ],
  menuUrl: 'https://sennadog.menudino.com/',
  menuButtonLabel: 'CARDÁPIO DIGITAL',
  whatsapp1Number: '5517991747057',
  whatsapp1Label: 'WHATSAPP 1 · VETORAZZO',
  whatsapp2Number: '5517992147047',
  whatsapp2Label: 'WHATSAPP 2 · VETORAZZO',
  whatsappMessage: 'Olá! Vim pelo Instagram da Senna Dog e gostaria de fazer um pedido!',
  addressText: 'Unidade Vetorazzo — São José do Rio Preto, SP',
  openingHours: 'Todos os dias (Dom a Sáb) · 17:30 às 23:30',
  locationUrl:
    'https://www.google.com/maps/search/?api=1&query=Senna+Dog+Dogueria+Vetorazzo+Sao+Jose+do+Rio+Preto',
  locationButtonLabel: 'LOCALIZAÇÃO NO GOOGLE MAPS',
  instagramUrl: 'https://www.instagram.com/sennadogdogueria/',
  instagramHandle: '@sennadogdogueria',
  instagramButtonLabel: 'INSTAGRAM OFICIAL',
  footerText: 'Senna Dog – O verdadeiro sabor do hot dog prensado!',
  showPromoBanner: true,
  showMenuButton: true,
  showWhatsapp1Button: true,
  showWhatsapp2Button: true,
  showLocationButton: true,
  showInstagramButton: true,
  showFloatingWhatsapp: true,
};
