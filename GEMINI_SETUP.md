# Google Gemini API Key Setup Guide (Free Tier)

Sidebling supports **Google Gemini** via the official `@google/genai` SDK (Interactions API) with a free tier from Google AI Studio — no credit card or prepaid balance required to get started.

## 1. Create Your Free Gemini API Key

1. Go to **Google AI Studio**: <https://aistudio.google.com/apikey>
2. Sign in with your Google account.
3. Click **Create API key** (select an existing Google Cloud project or let AI Studio create one for you).
4. Copy the generated key.

## 2. Add Your Key to `.env.local`

1. In the root of the `Sidebling` folder (next to `package.json`), open or create `.env.local` (you can copy [.env.example](./.env.example)).
2. Add your `GEMINI_API_KEY`:

```env
GEMINI_API_KEY=paste-your-gemini-api-key-here
```

3. Save the file. `.env.local` is already ignored by Git (`.env*`), so your key stays private.

## 3. Restart the Dev Server

Next.js reads `.env.local` on startup. Restart your dev server:

```bash
npm run dev
```

## 4. Available Gemini Models

The homepage model dropdown defaults to **`gemini-4-hydrogen`** and lets you switch between:

- **`gemini-4-hydrogen`** *(Default · Recommended)* — Fast, balanced Gemini 4 model
- **`gemini-4-argon`** — Efficient frontier reasoning model
- **`gemini-4-neon`** — Frontier intelligence with fast completion
- **`gemini-3.5-flash-lite`** — Fastest, high-throughput lightweight model

You can also switch to any **OpenAI** model from the same dropdown if you add `OPENAI_API_KEY` with API credits (see [OPENAI_SETUP.md](./OPENAI_SETUP.md)).
