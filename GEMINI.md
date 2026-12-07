# Sidebling — Project Overview

**Sidebling ("Monetize Your Hobbies")** is a Next.js web application designed to help users turn their interests and hobbies into actionable business ideas.

## Tech Stack

- **Framework**: Next.js `16.5.0` (App Router, Turbopack)
- **UI**: React `19.3.1`, TypeScript `5`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Typography**: `Inter` loaded via `next/font/google` (`--font-inter`)
- **Design Source**: [Sidebling Figma Design File](https://www.figma.com/design/enoMZm08WZ7dncWDJTIb7z) (`1440×900` `DESKTOP` frame, `Sidebling Tokens` variable collection, and reusable `SideblingLogo`, `HobbyInput`, and `IdeaCard` components)

## Project Structure

```text
Sidebling/
├── app/
│   ├── layout.tsx          # Root layout, Inter font setup, metadata, brand body defaults
│   ├── globals.css         # Tailwind v4 import and Sidebling CSS custom properties
│   └── page.tsx            # Main landing page composing header, hero input, and card strip
├── components/
│   ├── SideblingLogo.tsx   # Custom vector SVG wordmark + "MONETIZE YOUR HOBBIES" tagline
│   ├── HobbyInputBar.tsx   # Floating-label hobby input, "Show me the money" CTA, example hint
│   └── IdeaCardStrip.tsx   # Centered 7-card horizontal strip with peeking edge cards
├── next.config.ts          # Next.js 16 & Turbopack configuration
└── package.json            # Dependencies and scripts
```

## Design System & Tokens

| Token                       | Value                       | Usage                                                           |
| :-------------------------- | :-------------------------- | :-------------------------------------------------------------- |
| `--sidebling-green`         | `#009951`                   | Primary full-viewport background, CTA text, and `$` icon circle |
| `--sidebling-surface-shell` | `rgba(255, 255, 255, 0.08)` | Outer rounded capsule around the hero input + CTA button        |
| `--sidebling-surface-card`  | `rgba(255, 255, 255, 0.04)` | Translucent fill for bottom hobby idea cards                    |
| `--sidebling-surface-badge` | `rgba(255, 255, 255, 0.14)` | Pill background for `11 BUSINESS IDEAS` badges                  |
| `--sidebling-border-subtle` | `rgba(255, 255, 255, 0.20)` | Default borders for input field and idea cards                  |
| `--sidebling-border-focus`  | `rgba(255, 255, 255, 0.55)` | Highlighted input border on focus                               |

## Key UI Conventions

- **Floating-Label Input (`components/HobbyInputBar.tsx`)**:
  - Default (empty & unfocused): `"What is an interest or hobby that you enjoy?"` sits vertically centered inside the textfield (`18px`).
  - Focused or filled: The label smoothly shrinks to `12px` and animates **above** the textfield capsule (`-top-9 left-0`), while typed text stays vertically centered inside the input.
  - Clicking `"I like reading romance novels"` or any bottom idea card populates the input and activates the floating label.
- **Brand Logo (`components/SideblingLogo.tsx`)**:
  - Custom inline SVG (`viewBox="0 0 102 64"`) with `SIDE` aligned so its `I` sits directly above the nested `I` tucked inside `L` in `BLING`, an intentionally upside-down `B`, and `E`/`G` aligned on the right edge.
- **Bottom Card Strip (`components/IdeaCardStrip.tsx`)**:
  - Renders 7 translucent bordered cards (`224×172`) centered inside an `overflow-hidden` container so 5 full cards display with 2 edge cards peeking at the viewport edges on desktop.

## Development & Build Commands

```bash
npm run dev     # Start local development server
npm run lint    # Run ESLint
npm run build   # Create production build (Turbopack)
npm run start   # Serve production build
```

### Next.js 16 Configuration Notes

- `turbopack.root` is set to `process.cwd()` in `next.config.ts` so Turbopack stays scoped to the `Sidebling` workspace rather than walking up to parent lockfiles.
- `experimental.turbopackPluginRuntimeStrategy` is set to `"forceWorkerThreads"` to avoid Windows loopback port (`EACCES`) blocks when running `@tailwindcss/turbopack`.
