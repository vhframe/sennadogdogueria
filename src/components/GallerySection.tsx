import { useState } from 'react';
import { ExternalLink, Maximize2, X } from 'lucide-react';
import { OFFICIAL_ASSET_LIBRARY } from '../data/defaultConfig';
import type { SiteConfig } from '../types/siteConfig';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  config: SiteConfig;
}

export function GallerySection({ config }: GallerySectionProps) {
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  if (config.galleryImages.length === 0) return null;

  const getLabelForImage = (url: string, index: number): string => {
    const match = OFFICIAL_ASSET_LIBRARY.find((item) => item.url === url);
    return match ? match.label : `Destaque #${index + 1}`;
  };

  return (
    <section id="galeria" className="py-8 px-4 border-t border-white/10">
      <div className="flex items-end justify-between gap-3 mb-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FACC15]">
            Na Chapa Agora
          </p>
          <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-white mt-0.5 text-balance">
            Dogs & Burgers Artesanais
          </h2>
        </div>

        {config.showMenuButton && (
          <a
            href={config.menuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FACC15] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>Cardápio</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {config.galleryImages.map((imgUrl, index) => {
          const label = getLabelForImage(imgUrl, index);
          const isFeaturedFull =
            config.galleryImages.length % 2 === 1 && index === 0;
          return (
            <button
              key={`${imgUrl}-${index}`}
              type="button"
              onClick={() => setLightboxUrl(imgUrl)}
              className={`group relative rounded-2xl overflow-hidden bg-[#141417] border border-white/10 active:scale-[0.985] transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                isFeaturedFull ? 'col-span-2 aspect-[4/3]' : 'aspect-[3/4]'
              }`}
            >
              <ResilientImage
                src={imgUrl}
                alt={label}
                className="w-full h-full object-cover"
                fallbackTitle={config.brandName}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-end justify-between gap-2 text-left text-white">
                <span className="text-[11px] font-bold leading-tight">
                  {label}
                </span>
                <span className="p-1.5 rounded-lg bg-black/55 border border-white/15 shrink-0">
                  <Maximize2 className="w-3 h-3 text-[#FACC15]" aria-hidden="true" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {lightboxUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Visualização ampliada da foto"
          onClick={() => setLightboxUrl(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxUrl(null)}
            aria-label="Fechar foto ampliada"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-[#141417] border border-white/15 text-white hover:bg-[#D61F1F] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="max-w-[420px] w-full max-h-[85vh] rounded-2xl overflow-hidden border border-white/15 bg-[#141417]"
            onClick={(e) => e.stopPropagation()}
          >
            <ResilientImage
              src={lightboxUrl}
              alt={`${config.brandName} em destaque`}
              className="w-full max-h-[85vh] object-contain mx-auto"
              fallbackTitle={config.brandName}
            />
          </div>
        </div>
      )}
    </section>
  );
}
