"use client";

interface IdeaCardItem {
  id: number;
  quote: string;
  ideasCount: number;
}

const DEFAULT_CARDS: IdeaCardItem[] = Array.from({ length: 7 }, (_, index) => ({
  id: index + 1,
  quote: "I like to find broken things and fix them.",
  ideasCount: 11,
}));

interface IdeaCardStripProps {
  onSelectQuote?: (quote: string) => void;
}

export function IdeaCardStrip({ onSelectQuote }: IdeaCardStripProps) {
  return (
    <section
      aria-label="Example hobby business ideas"
      className="w-full overflow-hidden pb-10"
    >
      <div className="flex w-full items-stretch justify-center gap-5 px-4">
        {DEFAULT_CARDS.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={() => onSelectQuote?.(card.quote)}
            className="flex h-43 w-56 shrink-0 cursor-pointer flex-col items-start justify-between rounded-[10px] border border-white/20 bg-white/4 p-5 text-left transition-colors duration-150 hover:border-white/35 hover:bg-white/8"
          >
            <p className="text-[15px] font-medium leading-[1.4] text-white/92">&ldquo;{card.quote}&rdquo;</p>
            <span className="inline-flex items-center rounded-sm bg-white/[0.14] px-2 py-1.25 text-[9.5px] font-semibold uppercase tracking-[0.06em] text-white/90">
              {card.ideasCount} BUSINESS IDEAS
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
