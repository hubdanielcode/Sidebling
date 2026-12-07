import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import OpenAI from "openai";
import {
  DEFAULT_AI_MODEL,
  findAIModel,
  type BusinessIdea,
} from "@/lib/ai-models";

const SYSTEM_INSTRUCTION = [
  "You are Sidebling, an assistant that turns hobbies and personal interests into practical, realistic ways to make money.",
  "Return ONLY between 8 and 12 potential job or side-business ideas.",
  "Each idea must have a short, concrete 'title' and a clear 1-2 sentence 'description' explaining how to do it and how it earns money.",
  'Example: Title: "Write reviews on romance novels" | Description: "You can write reviews on romance novels and post them on places like YouTube, so you can earn ad revenue and sponsorship deals."',
  "Do not include any extra text, introductions, summaries, or more than 12 ideas.",
].join(" ");

const IDEAS_JSON_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["ideas"],
  properties: {
    ideas: {
      type: "array",
      minItems: 8,
      maxItems: 12,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["title", "description"],
        properties: {
          title: {
            type: "string",
            description: "Short, actionable job or side-business title.",
          },
          description: {
            type: "string",
            description:
              "Concise 1-2 sentence explanation of how to execute and monetize this idea.",
          },
        },
      },
    },
  },
} as const;

function parseAndValidateIdeas(rawContent: string): BusinessIdea[] {
  const cleaned = rawContent
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "");

  const parsed = JSON.parse(cleaned) as { ideas?: unknown };
  const rawIdeas = Array.isArray(parsed.ideas) ? parsed.ideas : [];

  return rawIdeas
    .filter(
      (item): item is BusinessIdea =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as BusinessIdea).title === "string" &&
        typeof (item as BusinessIdea).description === "string" &&
        (item as BusinessIdea).title.trim().length > 0 &&
        (item as BusinessIdea).description.trim().length > 0
    )
    .slice(0, 12)
    .map((item) => ({
      title: item.title.trim(),
      description: item.description.trim(),
    }));
}

const GEMINI_FALLBACK_ORDER = [
  "gemini-4-hydrogen",
  "gemini-3.5-flash-lite",
  "gemini-4-argon",
  "gemini-3.1-flash-lite",
  "gemini-4-neon",
] as const;

function isTransientOverloadError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message.toLowerCase() : "";
  return (
    msg.includes("503") ||
    msg.includes("high demand") ||
    msg.includes("unavailable") ||
    msg.includes("overloaded")
  );
}

async function generateWithGemini(
  hobby: string,
  preferredModel: string
): Promise<{ text: string; usedModel: string }> {
  const apiKey =
    process.env.GEMINI_API_KEY?.trim() || process.env.GOOGLE_API_KEY?.trim();

  if (!apiKey) {
    throw new Error(
      "MISSING_GEMINI_KEY:Add your free GEMINI_API_KEY to .env.local (see GEMINI_SETUP.md) and restart the dev server."
    );
  }

  const ai = new GoogleGenAI({ apiKey });
  const candidates = [
    preferredModel,
    ...GEMINI_FALLBACK_ORDER.filter((m) => m !== preferredModel),
  ];

  let lastError: unknown;
  for (const candidateModel of candidates) {
    try {
      const interaction = await ai.interactions.create({
        model: candidateModel,
        system_instruction: SYSTEM_INSTRUCTION,
        input: `Hobby or interest: "${hobby}"`,
        store: false,
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: IDEAS_JSON_SCHEMA,
        },
      });

      const text = interaction.output_text;
      if (text) {
        return { text, usedModel: candidateModel };
      }
      lastError = new Error(`${candidateModel} returned an empty response.`);
    } catch (err: unknown) {
      lastError = err;
      if (!isTransientOverloadError(err)) {
        throw err;
      }
    }
  }

  throw lastError ?? new Error("All Gemini models are temporarily busy. Please try again.");
}

async function generateWithOpenAI(hobby: string, model: string): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      "MISSING_OPENAI_KEY:Add your OPENAI_API_KEY to .env.local (see OPENAI_SETUP.md), or switch to a free-tier Google Gemini model in the dropdown."
    );
  }

  const client = new OpenAI({ apiKey });
  const completion = await client.chat.completions.create({
    model,
    messages: [
      { role: "system", content: SYSTEM_INSTRUCTION },
      { role: "user", content: `Hobby or interest: "${hobby}"` },
    ],
    response_format: {
      type: "json_schema",
      json_schema: {
        name: "hobby_business_ideas",
        strict: true,
        schema: IDEAS_JSON_SCHEMA,
      },
    },
  });

  const text = completion.choices[0]?.message?.content;
  if (!text) {
    throw new Error("OpenAI returned an empty response. Please try again.");
  }

  return text;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as {
      hobby?: unknown;
      model?: unknown;
    } | null;

    const hobby = typeof body?.hobby === "string" ? body.hobby.trim() : "";
    if (!hobby) {
      return NextResponse.json(
        { error: "Please enter an interest or hobby first." },
        { status: 400 }
      );
    }

    if (hobby.length > 300) {
      return NextResponse.json(
        { error: "Please keep your hobby description under 300 characters." },
        { status: 400 }
      );
    }

    const requestedModelId =
      typeof body?.model === "string" ? body.model.trim() : "";
    const envModelId =
      process.env.AI_MODEL?.trim() || process.env.OPENAI_MODEL?.trim() || "";

    const resolvedModel =
      findAIModel(requestedModelId) ||
      findAIModel(envModelId) ||
      findAIModel(DEFAULT_AI_MODEL)!;

    const { text: rawContent, usedModel } =
      resolvedModel.provider === "gemini"
        ? await generateWithGemini(hobby, resolvedModel.id)
        : {
            text: await generateWithOpenAI(hobby, resolvedModel.id),
            usedModel: resolvedModel.id,
          };

    const ideas = parseAndValidateIdeas(rawContent);

    if (ideas.length < 8) {
      return NextResponse.json(
        {
          error:
            "The model returned fewer than 8 ideas. Please try again or pick another model.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      hobby,
      model: usedModel,
      provider: resolvedModel.provider,
      ideas,
    });
  } catch (err: unknown) {
    if (err instanceof Error && err.message.startsWith("MISSING_GEMINI_KEY:")) {
      return NextResponse.json(
        { error: err.message.replace("MISSING_GEMINI_KEY:", "") },
        { status: 500 }
      );
    }

    if (err instanceof Error && err.message.startsWith("MISSING_OPENAI_KEY:")) {
      return NextResponse.json(
        { error: err.message.replace("MISSING_OPENAI_KEY:", "") },
        { status: 500 }
      );
    }

    if (err instanceof OpenAI.APIError) {
      if (err.code === "insufficient_quota" || err.message.toLowerCase().includes("no credits")) {
        return NextResponse.json(
          {
            error:
              "Your OpenAI API account has $0 credits remaining. Add prepaid credits in OpenAI Billing or switch to a free-tier Google Gemini model in the dropdown.",
          },
          { status: 402 }
        );
      }

      const isModelIssue =
        err.status === 404 ||
        err.code === "model_not_found" ||
        err.message.toLowerCase().includes("model");

      const hint = isModelIssue
        ? " Try selecting a different model from the dropdown."
        : "";

      return NextResponse.json(
        {
          error: `OpenAI API error (${err.status ?? "unknown"}): ${err.message}${hint}`,
        },
        {
          status:
            err.status && err.status >= 400 && err.status < 600
              ? err.status
              : 502,
        }
      );
    }

    const message =
      err instanceof Error
        ? err.message
        : "Failed to generate business ideas. Please try again.";

    return NextResponse.json(
      { error: `AI request failed: ${message}` },
      { status: 502 }
    );
  }
}
