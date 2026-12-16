# ჩერია ფოტინე — cheria

Catalogue e-commerce site for **ჩერია ფოტინე**, a Georgian handmade-crochet
brand that currently sells only through Instagram DMs. Georgian-first,
Next.js App Router.

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

```bash
pnpm build                 # must pass before calling anything done
pnpm exec tsc --noEmit
pnpm lint
```

## Current state

A working visual prototype: design system, self-hosted Georgian fonts, the knit
texture system, a houseplant-style header, the home page, and a product page at
`/product/[slug]` with 5 products and 4–5 real photos each.

Not built yet: shop/category pages, cart, order form, static pages, i18n,
the scroll-motion system, `/api/orders`.

**Prices and size charts in `src/lib/products.ts` are placeholders** — market
estimates, not the brand's numbers.

## Documentation

| Doc | What it holds |
|---|---|
| [docs/PROJECT.md](docs/PROJECT.md) | Why the site exists, locked decisions, design references, roadmap, open questions |
| [docs/DESIGN.md](docs/DESIGN.md) | Palette, typography, Georgian text rules, the knit-texture system |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Stack, file map, data model, conventions, gotchas, verification checklist |
| [docs/CONTENT.md](docs/CONTENT.md) | The catalogue, the photo pipeline, how to add a product |
| [docs/research/](docs/research/) | The Instagram dossier and the first visual mock — reference only, not part of the build |
| [AGENTS.md](AGENTS.md) | Orientation for coding agents (plus Next.js's own managed notes) |

New here — human or agent — start with `AGENTS.md`, then `docs/PROJECT.md`.
