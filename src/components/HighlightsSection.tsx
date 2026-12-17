interface HighlightItem {
  emoji: string;
  title: string;
  description: string;
  accentClass: string;
}

const HIGHLIGHTS: HighlightItem[] = [
  {
    emoji: '🌭',
    title: 'Hot Dogs prensados.',
    description: 'Pão tostado na chapa, dourado por fora e super suculento por dentro.',
    accentClass: 'text-[#FACC15]',
  },
  {
    emoji: '🍔',
    title: 'Hambúrgueres artesanais.',
    description: 'Blend suculento na brasa/chapa com cheddar derretido, bacon e pão brioche.',
    accentClass: 'text-[#F87171]',
  },
  {
    emoji: '🔥',
    title: 'Ingredientes selecionados.',
    description: 'Carnes temperadas na casa, molhos especiais e insumos frescos todo dia.',
    accentClass: 'text-[#FACC15]',
  },
  {
    emoji: '🧀',
    title: 'Muito recheio e sabor.',
    description: 'Cheddar cremoso, catupiry e batata palha crocante sem economia.',
    accentClass: 'text-[#F87171]',
  },
  {
    emoji: '🚀',
    title: 'Entrega rápida.',
    description: 'Pedido direto no cardápio ou WhatsApp para chegar quentinho até você.',
    accentClass: 'text-[#FACC15]',
  },
  {
    emoji: '❤️',
    title: 'Qualidade em cada pedido.',
    description: 'Capricho na montagem de cada prensado, burger e combo.',
    accentClass: 'text-[#F87171]',
  },
];

export function HighlightsSection() {
  return (
    <section id="destaques" className="py-8 px-4 border-t border-white/10">
      <div className="mb-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FACC15]">
          Padrão Senna Dog
        </p>
        <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-white mt-0.5 text-balance">
          Por que todo mundo pede de novo
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {HIGHLIGHTS.map((item, idx) => (
          <div
            key={item.title}
            className="bg-[#141417] border border-white/10 rounded-2xl p-4 flex items-start gap-3.5"
          >
            <span className="text-2xl leading-none pt-0.5 shrink-0" role="img" aria-label={item.title}>
              {item.emoji}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className={`text-sm font-bold tracking-tight ${item.accentClass}`}>
                  {item.title}
                </h3>
                <span className="text-[11px] font-medium text-zinc-500 tabular-nums">
                  0{idx + 1}
                </span>
              </div>
              <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
