"use client";

import { useRef, useState, type FormEvent } from "react";
import { AI_MODELS, AI_MODEL_TIERS } from "@/lib/ai-models";

interface HobbyInputBarProps {
  value: string;
  onChange: (nextValue: string) => void;
  selectedModel: string;
  onModelChange: (modelId: string) => void;
  isLoading?: boolean;
  onSubmit?: (hobby: string) => void;
}

export function HobbyInputBar({ value, onChange, selectedModel, onModelChange, isLoading = false, onSubmit }: HobbyInputBarProps) {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const isFloated = isFocused || value.length > 0;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;
    if (!value.trim()) {
      inputRef.current?.focus();
      return;
    }
    onSubmit?.(value.trim());
  };

  const handleExampleClick = () => {
    onChange("I like reading romance novels");
    inputRef.current?.focus();
  };

  return (
    <div className="w-full max-w-190 pt-7">
      <form
        onSubmit={handleSubmit}
        className="relative flex flex-col gap-2 rounded-lg bg-white/8 p-2 sm:flex-row sm:items-stretch"
      >
        {/* Textfield with floating label that animates above the textfield */}
        <div
          onClick={() => inputRef.current?.focus()}
          className={`relative flex-1 cursor-text rounded-md border transition-colors duration-200 ${
            isFocused ? "border-white/60 bg-white/4" : "border-white/20 bg-transparent hover:border-white/35"
          }`}
        >
          <input
            ref={inputRef}
            id="hobby-input"
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder=" "
            autoComplete="off"
            disabled={isLoading}
            className="peer h-17 w-full bg-transparent px-6 text-[18px] font-normal text-white outline-none disabled:opacity-70"
          />
          <label
            htmlFor="hobby-input"
            className={`pointer-events-none absolute origin-left truncate transition-all duration-200 ease-out ${
              isFloated
                ? "-top-9 left-0 text-[12px] font-medium tracking-[0.01em] text-white/90"
                : "top-1/2 left-6 right-5 -translate-y-1/2 text-[16px] font-medium text-white/95 sm:text-[18px]"
            }`}
          >
            What is an interest or hobby that you enjoy?
          </label>
        </div>

        {/* White CTA Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex h-17 shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-white px-6 text-[14px] font-semibold text-[#009951] shadow-sm transition-all duration-150 hover:bg-white/95 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-80 sm:w-54.5"
        >
          {isLoading ? (
            <>
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-2 border-[#009951]/30 border-t-[#009951]"
              />
              <span>Finding ideas...</span>
            </>
          ) : (
            <>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
              >
                <circle
                  cx="10"
                  cy="10"
                  r="10"
                  fill="#009951"
                />
                <path
                  d="M10 4.8V15.2M12.3 7.6C12.3 6.55 11.27 5.8 10 5.8C8.73 5.8 7.7 6.45 7.7 7.4C7.7 8.35 8.5 8.85 10 9.25C11.5 9.65 12.4 10.15 12.4 11.25C12.4 12.3 11.33 13 10 13C8.67 13 7.6 12.25 7.6 11.15"
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Show me the money</span>
            </>
          )}
        </button>
      </form>

      {/* Example hint + AI model selector below input */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1.5">
        <button
          type="button"
          onClick={handleExampleClick}
          className="cursor-pointer text-[11.5px] font-normal text-white/72 transition-colors hover:text-white"
        >
          &ldquo;I like reading romance novels&rdquo;
        </button>

        <label className="inline-flex items-center gap-1.5 text-[11.5px] text-white/72">
          <span>Model:</span>
          <select
            aria-label="AI Model"
            value={selectedModel}
            onChange={(e) => onModelChange(e.target.value)}
            disabled={isLoading}
            className="cursor-pointer rounded-md border border-white/20 bg-white/8 px-2 py-1 text-[11.5px] font-medium text-white outline-none transition-colors hover:border-white/40 focus:border-white/60 disabled:opacity-60"
          >
            {AI_MODEL_TIERS.map((tier) => (
              <optgroup
                key={tier}
                label={tier}
                className="bg-[#007a40] text-white"
              >
                {AI_MODELS.filter((m) => m.tier === tier).map((model) => (
                  <option
                    key={model.id}
                    value={model.id}
                    className="bg-[#007a40] text-white"
                  >
                    {model.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
