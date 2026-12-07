"use client";

import type { BusinessIdea } from "@/lib/ai-models";

interface IdeaResultsListProps {
  hobby: string;
  model: string;
  ideas: BusinessIdea[];
  isLoading: boolean;
  error: string | null;
  onClear: () => void;
}

export function IdeaResultsList({ hobby, model, ideas, isLoading, error, onClear }: IdeaResultsListProps) {
  if (!isLoading && !error && ideas.length === 0) {
    return null;
  }

  return (
    <section
      aria-live="polite"
      className="mt-10 w-full max-w-260 pb-6"
    >
      {error && (
        <div
          role="alert"
          className="rounded-[10px] border border-white/30 bg-black/20 px-5 py-4 text-[14px] text-white"
        >
          <p className="font-semibold">Unable to generate ideas</p>
          <p className="mt-1 text-white/85">{error}</p>
        </div>
      )}

      {isLoading && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-[13px] font-medium text-white/85">
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            <span>Generating 8–12 business ideas with {model}...</span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-39 animate-pulse rounded-[10px] border border-white/15 bg-white/6 p-5"
              >
                <div className="h-4 w-3/4 rounded bg-white/20" />
                <div className="mt-3 h-3 w-full rounded bg-white/15" />
                <div className="mt-2 h-3 w-5/6 rounded bg-white/15" />
              </div>
            ))}
          </div>
        </div>
      )}

      {!isLoading && !error && ideas.length > 0 && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-sm bg-white/16 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-white">
                {ideas.length} BUSINESS IDEAS
              </span>
              <span className="text-[14px] font-medium text-white/90">for &ldquo;{hobby}&rdquo;</span>
              <span className="rounded-sm border border-white/20 bg-white/6 px-2 py-0.5 text-[11px] text-white/75">{model}</span>
            </div>

            <button
              type="button"
              onClick={onClear}
              className="cursor-pointer rounded-md border border-white/20 px-3 py-1 text-[12px] font-medium text-white/85 transition-colors hover:border-white/40 hover:bg-white/8 hover:text-white"
            >
              Clear results
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ideas.map((idea, index) => (
              <article
                key={`${idea.title}-${index}`}
                className="flex flex-col justify-between rounded-[10px] border border-white/20 bg-white/6 p-5 transition-colors hover:border-white/35 hover:bg-white/10"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-white/60">Idea {index + 1}</span>
                  <h2 className="mt-1 text-[16px] font-semibold leading-[1.35] text-white">{idea.title}</h2>
                  <p className="mt-2.5 text-[13.5px] leading-[1.55] text-white/85">{idea.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
