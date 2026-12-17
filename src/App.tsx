import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  UtensilsCrossed,
} from 'lucide-react';
import { FloatingWhatsapp } from './components/FloatingWhatsapp';
import { GallerySection } from './components/GallerySection';
import { HighlightsSection } from './components/HighlightsSection';
import { ResilientImage } from './components/ResilientImage';
import { DEFAULT_SITE_CONFIG, OFFICIAL_ASSET_LIBRARY } from './data/defaultConfig';
import { fetchPortfolioConfig } from './lib/supabase';
import type { SiteConfig } from './types/siteConfig';
import { buildWhatsappUrl, formatBrazilianPhone } from './utils/validation';

export default function App() {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [activeHeroImage, setActiveHeroImage] = useState<string>(DEFAULT_SITE_CONFIG.heroImageUrl);

  useEffect(() => {
    let active = true;
    fetchPortfolioConfig().then((remoteConfig) => {
      if (!active) return;
      setConfig(remoteConfig);
      setActiveHeroImage(remoteConfig.heroImageUrl);
    });
    return () => {
      active = false;
    };
  }, []);

  const whatsapp1Href = buildWhatsappUrl(config.whatsapp1Number, config.whatsappMessage);
  const whatsapp2Href = buildWhatsappUrl(config.whatsapp2Number, config.whatsappMessage);

  const heroThumbnails = config.galleryImages.slice(0, 4);
  const activeHeroLabel =
    OFFICIAL_ASSET_LIBRARY.find((a) => a.url === activeHeroImage)?.label ??
    'Hot Dog Prensado & Burger Artesanal';

  return (
    <div className="min-h-screen bg-[#050507] text-white flex justify-center">
      {/* Centered Mobile-Only Container */}
      <div className="w-full max-w-[440px] min-h-screen bg-[#0B0B0D] sm:border-x sm:border-white/10 sm:shadow-2xl flex flex-col">
        {/* Slim Promotional Strip */}
        {config.showPromoBanner && config.promoText && (
          <div className="bg-[#D61F1F] text-white text-center px-3 py-2 text-xs font-semibold tracking-wide">
            {config.promoText}
          </div>
        )}

        {/* Compact Mobile Header */}
        <header className="px-4 h-14 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0B0B0D]">
          <a
            href="#topo"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] rounded-lg"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden border border-[#FACC15]/70 shrink-0 bg-[#D61F1F]">
              <ResilientImage
                src={config.logoUrl}
                alt={config.brandName}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-display text-lg font-extrabold uppercase tracking-wide text-white">
              {config.brandName}
            </span>
          </a>

          <a
            href={config.menuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#D61F1F] hover:bg-[#E62828] text-xs font-bold uppercase tracking-wide text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
          >
            <UtensilsCrossed className="w-3.5 h-3.5 text-[#FACC15]" aria-hidden="true" />
            <span>Cardápio</span>
          </a>
        </header>

        <main id="topo" className="flex-1">
          {/* Mobile Hero & Link-in-Bio Action Hub */}
          <section id="pedidos" className="px-4 pt-6 pb-8 space-y-5">
            {/* Brand Logo + Location Eyebrow */}
            <div className="flex items-center gap-3.5">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#FACC15] shadow-lg shadow-[#D61F1F]/30 shrink-0 bg-[#D61F1F]">
                <ResilientImage
                  src={config.logoUrl}
                  alt={`Logotipo ${config.brandName}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FACC15]">
                  <span>{config.unitName}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-zinc-400">{config.instagramHandle}</span>
                </div>
                <p className="text-sm font-semibold text-white mt-0.5">
                  Dogs Prensados & Burgers Artesanais
                </p>
                <p className="text-xs text-zinc-400 mt-0.5">
                  São José do Rio Preto, SP
                </p>
              </div>
            </div>

            {/* Headline & Subtitle */}
            <div className="space-y-2">
              <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight text-white text-balance">
                {config.heroTitle}
              </h1>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {config.heroSubtitle}
              </p>
            </div>

            {/* Featured Interactive Photo Card (Dogs & Burgers) */}
            <div className="space-y-2.5">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 bg-[#141417]">
                <ResilientImage
                  src={activeHeroImage}
                  alt={activeHeroLabel}
                  className="w-full h-full object-cover"
                  fallbackTitle={config.brandName}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#FACC15]">
                      Especial da Casa
                    </p>
                    <p className="text-base font-bold text-white truncate mt-0.5">
                      {activeHeroLabel}
                    </p>
                  </div>
                  <a
                    href={config.menuUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FACC15] hover:bg-yellow-300 text-black text-[11px] font-extrabold uppercase tracking-wide whitespace-nowrap shrink-0"
                  >
                    <span>Pedir</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {heroThumbnails.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {heroThumbnails.map((thumbUrl, index) => {
                    const isSelected = activeHeroImage === thumbUrl;
                    return (
                      <button
                        key={`${thumbUrl}-${index}`}
                        type="button"
                        onClick={() => setActiveHeroImage(thumbUrl)}
                        aria-label={`Visualizar foto destaque ${index + 1}`}
                        className={`relative aspect-[4/3] rounded-xl overflow-hidden border transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#FACC15] ring-2 ring-[#FACC15]/40'
                            : 'border-white/10 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <ResilientImage
                          src={thumbUrl}
                          alt={`Miniatura ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Primary Mobile Bio Buttons Stack */}
            <div className="space-y-3 pt-1">
              {/* 1. Cardápio Digital */}
              {config.showMenuButton && (
                <a
                  href={config.menuUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer group w-full min-h-[60px] px-4 py-3.5 rounded-2xl bg-[#D61F1F] hover:bg-[#E62828] text-white shadow-lg shadow-[#D61F1F]/30 border border-[#FACC15]/35 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-black/25 flex items-center justify-center shrink-0">
                      <UtensilsCrossed className="w-5 h-5 text-[#FACC15]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 text-left">
                      <span className="block text-base font-extrabold tracking-wide uppercase truncate">
                        {config.menuButtonLabel}
                      </span>
                      <span className="block text-xs text-white/85 truncate">
                        Dogs prensados & burgers artesanais
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#FACC15] shrink-0" aria-hidden="true" />
                </a>
              )}

              {/* 2. Pedir pelo WhatsApp — Unidade Vetorazzo */}
              <div className="space-y-2 pt-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 px-1">
                  Pedir pelo WhatsApp · {config.unitName}
                </p>

                {config.showWhatsapp1Button && (
                  <a
                    href={whatsapp1Href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shimmer w-full min-h-[56px] px-4 py-3 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white border border-white/15 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <MessageCircle className="w-5 h-5 text-white shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <span className="block text-xs font-extrabold uppercase tracking-wide truncate">
                          {config.whatsapp1Label}
                        </span>
                        <span className="block text-xs text-white/90 tabular-nums truncate">
                          {formatBrazilianPhone(config.whatsapp1Number)}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 shrink-0 opacity-85" aria-hidden="true" />
                  </a>
                )}

                {config.showWhatsapp2Button && (
                  <a
                    href={whatsapp2Href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shimmer w-full min-h-[56px] px-4 py-3 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white border border-white/15 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <MessageCircle className="w-5 h-5 text-white shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <span className="block text-xs font-extrabold uppercase tracking-wide truncate">
                          {config.whatsapp2Label}
                        </span>
                        <span className="block text-xs text-white/90 tabular-nums truncate">
                          {formatBrazilianPhone(config.whatsapp2Number)}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 shrink-0 opacity-85" aria-hidden="true" />
                  </a>
                )}
              </div>

              {/* 3. Localização & Instagram */}
              {config.showLocationButton && (
                <a
                  href={config.locationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer w-full min-h-[54px] px-4 py-3 rounded-2xl bg-[#141417] hover:bg-[#1D1D22] text-white border border-white/15 hover:border-[#FACC15]/60 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <MapPin className="w-5 h-5 text-[#FACC15] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <span className="block text-xs font-bold uppercase tracking-wide truncate">
                        {config.locationButtonLabel}
                      </span>
                      <span className="block text-xs text-zinc-400 truncate">
                        {config.addressText}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 shrink-0" aria-hidden="true" />
                </a>
              )}

              {config.showInstagramButton && (
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer w-full min-h-[54px] px-4 py-3 rounded-2xl bg-[#141417] hover:bg-[#1D1D22] text-white border border-white/15 hover:border-[#FACC15]/60 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Instagram className="w-5 h-5 text-[#F87171] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <span className="block text-xs font-bold uppercase tracking-wide truncate">
                        {config.instagramButtonLabel}
                      </span>
                      <span className="block text-xs text-zinc-400 truncate">
                        {config.instagramHandle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 shrink-0" aria-hidden="true" />
                </a>
              )}
            </div>
          </section>

          {/* Seção de Destaques */}
          <HighlightsSection />

          {/* Galeria de Hot Dogs & Hambúrgueres Artesanais */}
          <GallerySection config={config} />

          {/* Localização & Horário */}
          <section id="localizacao" className="py-8 px-4 border-t border-white/10">
            <div className="bg-[#141417] border border-white/10 rounded-2xl p-5 space-y-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FACC15]">
                  Onde Estamos
                </p>
                <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-white mt-0.5">
                  {config.unitName}
                </h2>
              </div>

              <div className="space-y-3 text-xs text-zinc-300">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{config.addressText}</span>
                </div>
                <div className="pt-2 border-t border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <Clock className="w-4 h-4 text-[#F87171] shrink-0" aria-hidden="true" />
                    <span>Horário de Funcionamento</span>
                  </div>
                  <div className="grid grid-cols-1 gap-1.5 pl-6">
                    {[
                      { dayIndex: 0, label: 'DOM', hours: '17:30 às 23:30' },
                      { dayIndex: 1, label: 'SEG', hours: '17:30 às 23:30' },
                      { dayIndex: 2, label: 'TER', hours: '17:30 às 23:30' },
                      { dayIndex: 3, label: 'QUA', hours: '17:30 às 23:30' },
                      { dayIndex: 4, label: 'QUI', hours: '17:30 às 23:30' },
                      { dayIndex: 5, label: 'SEX', hours: '17:30 às 23:30' },
                      { dayIndex: 6, label: 'SÁB', hours: '17:30 às 23:30' },
                    ].map((row) => {
                      const isToday = new Date().getDay() === row.dayIndex;
                      return (
                        <div
                          key={row.label}
                          className={`flex items-center justify-between tabular-nums ${
                            isToday ? 'font-bold text-[#FACC15]' : 'text-zinc-300'
                          }`}
                        >
                          <span className="w-12">{row.label}</span>
                          <span>{row.hours}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <a
                href={config.locationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FACC15] hover:bg-yellow-300 text-black font-bold text-xs uppercase tracking-wide flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Abrir no Google Maps</span>
              </a>
            </div>
          </section>
        </main>

        {/* Rodapé */}
        <footer className="border-t border-white/10 bg-[#08080A] px-4 py-7 pb-24 text-center space-y-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-white">{config.footerText}</p>
            <p className="text-xs text-zinc-500">
              Hot Dogs Prensados & Hambúrgueres Artesanais · {config.unitName}
            </p>
          </div>

          <div className="flex items-center justify-center gap-3">
            <a
              href={config.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram oficial da Senna Dog"
              className="w-11 h-11 rounded-xl bg-[#141417] border border-white/10 hover:border-[#FACC15] text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={whatsapp1Href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp da Senna Dog"
              className="w-11 h-11 rounded-xl bg-[#141417] border border-white/10 hover:border-[#16A34A] text-zinc-300 hover:text-[#4ADE80] flex items-center justify-center transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={config.locationUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Localização da Senna Dog no Google Maps"
              className="w-11 h-11 rounded-xl bg-[#141417] border border-white/10 hover:border-[#FACC15] text-zinc-300 hover:text-[#FACC15] flex items-center justify-center transition-colors"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </footer>
      </div>

      {/* Botão Flutuante do WhatsApp */}
      <FloatingWhatsapp config={config} />
    </div>
  );
}
