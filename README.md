# SLU Template

A clean, academic-style Next.js template inspired by [Saint Louis University](https://www.slu.edu/)'s design language.

## Features

- **Academic Typography**: Source Serif 4 (headings) + Inter (body) + JetBrains Mono (code)
- **SLU Blue Color System**: `#003DA5` primary with carefully paired grays and accents
- **High Contrast**: 7:1+ contrast ratio, WCAG AAA compliant
- **Light & Dark Mode**: Full dark mode support with semantic color tokens
- **shadcn/ui Components**: Pre-configured with the SLU academic theme
- **Tailwind CSS 4**: Latest version with CSS custom properties

## Tech Stack

- [Next.js](https://nextjs.org/) — React framework
- [Tailwind CSS 4](https://tailwindcss.com/) — Utility-first CSS
- [shadcn/ui](https://ui.shadcn.com/) — UI components (Button, Card, Input, Label, Badge, etc.)
- [TypeScript](https://www.typescriptlang.org/) — Type safety

## Quick Start

```bash
git clone https://github.com/JohnnyChen1113/slu-template.git
cd slu-template
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Design Tokens

All colors are defined as CSS custom properties in `src/app/globals.css`:

| Token | Light | Purpose |
|-------|-------|---------|
| `--primary` | `#003DA5` | SLU Blue — buttons, links, accents |
| `--foreground` | `#1a1a2e` | Primary text |
| `--muted-foreground` | `#4a4a6a` | Secondary text |
| `--background` | `#ffffff` | Page background |
| `--secondary` | `#f7f8fa` | Subtle backgrounds |
| `--accent` | `#f0f4fa` | Blue-tinted backgrounds |
| `--border` | `#e2e5eb` | Borders and dividers |
| `--success` | `#0f7b3f` | Success states |
| `--destructive` | `#c41e3a` | Error states |

## Adding More shadcn/ui Components

```bash
npx shadcn@latest add dialog
npx shadcn@latest add select
npx shadcn@latest add textarea
```

Components will automatically inherit the SLU theme.

## License

MIT
