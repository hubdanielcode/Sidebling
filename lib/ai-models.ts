export type AIProvider = "gemini" | "openai";

export interface AIModelOption {
  id: string;
  provider: AIProvider;
  label: string;
  tier:
    | "Google Gemini (Free Tier)"
    | "OpenAI GPT-6 (Latest)"
    | "OpenAI GPT-5"
    | "OpenAI GPT-4.1"
    | "OpenAI GPT-4o";
  description: string;
}

export interface BusinessIdea {
  title: string;
  description: string;
}

/**
 * Prioritized AI models across Google Gemini (free tier first) and OpenAI.
 * Override the default via AI_MODEL in .env.local if desired.
 */
export const AI_MODELS: readonly AIModelOption[] = [
  // Google Gemini (Free Tier available via Google AI Studio)
  {
    id: "gemini-4-hydrogen",
    provider: "gemini",
    label: "Gemini 4 Hydrogen (Recommended · Free Tier)",
    tier: "Google Gemini (Free Tier)",
    description: "Fast, balanced Gemini 4 model for everyday apps",
  },
  {
    id: "gemini-4-argon",
    provider: "gemini",
    label: "Gemini 4 Argon",
    tier: "Google Gemini (Free Tier)",
    description: "Efficient frontier reasoning model",
  },
  {
    id: "gemini-4-neon",
    provider: "gemini",
    label: "Gemini 4 Neon",
    tier: "Google Gemini (Free Tier)",
    description: "Frontier intelligence with fast completion",
  },
  {
    id: "gemini-3.5-flash-lite",
    provider: "gemini",
    label: "Gemini 3.5 Flash-Lite",
    tier: "Google Gemini (Free Tier)",
    description: "Fastest, high-throughput lightweight model",
  },
  {
    id: "gemini-3.1-flash-lite",
    provider: "gemini",
    label: "Gemini 3.1 Flash-Lite",
    tier: "Google Gemini (Free Tier)",
    description: "Cost-efficient, high-availability lightweight model",
  },

  // OpenAI (requires prepaid API credits)
  {
    id: "gpt-6.2-sol",
    provider: "openai",
    label: "GPT-6.2 Sol",
    tier: "OpenAI GPT-6 (Latest)",
    description: "Latest balanced OpenAI flagship",
  },
  {
    id: "gpt-6.2-astra",
    provider: "openai",
    label: "GPT-6.2 Astra",
    tier: "OpenAI GPT-6 (Latest)",
    description: "Flagship reasoning model for complex workflows",
  },
  {
    id: "gpt-6.1-terra",
    provider: "openai",
    label: "GPT-6.1 Terra",
    tier: "OpenAI GPT-6 (Latest)",
    description: "Fast, natural text generation",
  },
  {
    id: "gpt-6-luna",
    provider: "openai",
    label: "GPT-6 Luna",
    tier: "OpenAI GPT-6 (Latest)",
    description: "Cost-efficient latest-gen OpenAI model",
  },
  {
    id: "gpt-5-mini",
    provider: "openai",
    label: "GPT-5 Mini",
    tier: "OpenAI GPT-5",
    description: "Lightweight GPT-5 model",
  },
  {
    id: "gpt-5",
    provider: "openai",
    label: "GPT-5",
    tier: "OpenAI GPT-5",
    description: "Unified reasoning model",
  },
  {
    id: "gpt-4.1-mini",
    provider: "openai",
    label: "GPT-4.1 Mini",
    tier: "OpenAI GPT-4.1",
    description: "Fast, affordable GPT-4.1 variant",
  },
  {
    id: "gpt-4.1",
    provider: "openai",
    label: "GPT-4.1",
    tier: "OpenAI GPT-4.1",
    description: "High-accuracy instruction following",
  },
  {
    id: "gpt-4o-mini",
    provider: "openai",
    label: "GPT-4o Mini",
    tier: "OpenAI GPT-4o",
    description: "Fast classic fallback",
  },
  {
    id: "gpt-4o",
    provider: "openai",
    label: "GPT-4o",
    tier: "OpenAI GPT-4o",
    description: "Classic omni-model fallback",
  },
] as const;

export const AI_MODEL_TIERS: readonly AIModelOption["tier"][] = [
  "Google Gemini (Free Tier)",
  "OpenAI GPT-6 (Latest)",
  "OpenAI GPT-5",
  "OpenAI GPT-4.1",
  "OpenAI GPT-4o",
] as const;

export const DEFAULT_AI_MODEL = AI_MODELS[0].id;

export function findAIModel(modelId: string): AIModelOption | undefined {
  return AI_MODELS.find((m) => m.id === modelId);
}
