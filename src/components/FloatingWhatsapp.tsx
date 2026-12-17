import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import type { SiteConfig } from '../types/siteConfig';
import { buildWhatsappUrl, formatBrazilianPhone } from '../utils/validation';

interface FloatingWhatsappProps {
  config: SiteConfig;
}

export function FloatingWhatsapp({ config }: FloatingWhatsappProps) {
  const [open, setOpen] = useState(false);

  if (!config.showFloatingWhatsapp) return null;

  const hasW1 = config.showWhatsapp1Button && Boolean(config.whatsapp1Number);
  const hasW2 = config.showWhatsapp2Button && Boolean(config.whatsapp2Number);

  if (!hasW1 && !hasW2) return null;

  const url1 = buildWhatsappUrl(config.whatsapp1Number, config.whatsappMessage);
  const url2 = buildWhatsappUrl(config.whatsapp2Number, config.whatsappMessage);

  // If only one number is active, render a direct anchor link
  if (hasW1 !== hasW2) {
    const directUrl = hasW1 ? url1 : url2;
    return (
      <div className="fixed bottom-4 right-4 z-40">
        <a
          href={directUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Pedir pelo WhatsApp"
          className="btn-shimmer flex items-center gap-2.5 h-12 px-4 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm shadow-lg shadow-black/50 border border-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
        >
          <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">Pedir no WhatsApp</span>
        </a>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      {open && (
        <div
          className="w-72 bg-[#141417] border border-white/15 rounded-2xl p-3 shadow-2xl shadow-black/70 space-y-2"
          role="dialog"
          aria-label="Escolha o WhatsApp para atendimento"
        >
          <div className="flex items-center justify-between px-1 pb-1 border-b border-white/10">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#FACC15]">
              {config.unitName}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar opções de WhatsApp"
              className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <a
            href={url1}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl bg-[#1E1E24] hover:bg-[#16A34A] text-white transition-colors group"
          >
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate">{config.whatsapp1Label}</div>
              <div className="text-xs text-zinc-400 group-hover:text-white/90 tabular-nums">
                {formatBrazilianPhone(config.whatsapp1Number)}
              </div>
            </div>
            <MessageCircle className="w-4 h-4 shrink-0 text-[#4ADE80] group-hover:text-white" />
          </a>

          <a
            href={url2}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl bg-[#1E1E24] hover:bg-[#16A34A] text-white transition-colors group"
          >
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate">{config.whatsapp2Label}</div>
              <div className="text-xs text-zinc-400 group-hover:text-white/90 tabular-nums">
                {formatBrazilianPhone(config.whatsapp2Number)}
              </div>
            </div>
            <MessageCircle className="w-4 h-4 shrink-0 text-[#4ADE80] group-hover:text-white" />
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Pedir pelo WhatsApp"
        className="btn-shimmer flex items-center gap-2.5 h-12 px-4 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm shadow-lg shadow-black/50 border border-white/15 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap">WhatsApp</span>
      </button>
    </div>
  );
}
