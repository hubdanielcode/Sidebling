# OpenAI API Key Setup Guide

Sidebling uses the official OpenAI Node.js SDK inside a server-side Next.js Route Handler (`app/api/ideas/route.ts`) so your API key is **never exposed to the browser**.

## 1. Find or Create Your OpenAI API Key

1. Go to the OpenAI Platform dashboard: <https://platform.openai.com/api-keys>
2. Sign in to your OpenAI account (or create one if you don't have one yet).
3. In the left sidebar, open **API keys** (under **Project** or **Organization**).
4. Click **+ Create new secret key**.
5. Give the key a recognizable name (for example, `Sidebling Local Dev`), choose the project, and click **Create secret key**.
6. **Copy the key immediately** (it starts with `sk-proj-...` or `sk-...`) — OpenAI only displays the full secret once.
7. Make sure your OpenAI account has billing/credits enabled under **Settings → Billing** (<https://platform.openai.com/settings/organization/billing/overview>), otherwise API requests will return a `429` insufficient quota error.

## 2. Add Your API Key to the Project

1. In the root of the `Sidebling` folder (next to `package.json`), create a file named `.env.local` (you can copy [.env.example](./.env.example)).
2. Paste your API key into `.env.local`:

```env
OPENAI_API_KEY=sk-proj-paste-your-real-key-here

# Optional: set your preferred default model (defaults to gpt-6.2-sol)
OPENAI_MODEL=gpt-6.2-sol
```

3. Save the file. `.env.local` is already listed in `.gitignore` (`.env*`), so it will **not** be committed to Git.

## 3. Restart the Development Server

Next.js loads `.env.local` on startup. After saving your key, restart the dev server:

```bash
npm run dev
```

## 4. Choosing Models

Sidebling prioritizes the most recent OpenAI models first and lets you switch models directly from the homepage selector under the input bar:

| Generation | Model IDs |
| :--- | :--- |
| **GPT-6 (Latest, Default)** | `gpt-6.2-sol`, `gpt-6.2-astra`, `gpt-6.1-terra`, `gpt-6-luna` |
| **GPT-5** | `gpt-5-mini`, `gpt-5` |
| **GPT-4.1** | `gpt-4.1-mini`, `gpt-4.1` |
| **GPT-4o** | `gpt-4o-mini`, `gpt-4o` |

> [!TIP]
> If your OpenAI account tier does not yet have access to a GPT-6 model, pick **GPT-5 Mini**, **GPT-4.1 Mini**, or **GPT-4o Mini** from the dropdown next to the example hint — no code changes required.

## Troubleshooting

- **`Missing OPENAI_API_KEY`**: Verify the file is named `.env.local` (not `.env.local.txt`) in the `Sidebling` root directory and restart `npm run dev`.
- **`401 Unauthorized`**: Double-check that there are no extra spaces or quotes around your key and that the key has not been revoked.
- **`404 model_not_found`**: Your OpenAI organization may not have access to that model yet — switch to another model in the homepage selector.
- **`429 Rate limit / insufficient_quota`**: Add API credits in your OpenAI Billing dashboard.
