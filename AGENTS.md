<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Cheria Fotine — start here

A Georgian-language catalogue e-commerce site for a handmade-crochet brand.
Read these before touching anything; they carry decisions and findings that are
expensive to rediscover:

| Doc | What it holds |
|---|---|
| [docs/PROJECT.md](docs/PROJECT.md) | Why the site exists, locked decisions, design references, roadmap, open questions |
| [docs/DESIGN.md](docs/DESIGN.md) | Palette, typography, **Georgian text rules**, the knit-texture system, rejected approaches |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Stack, file map, data model, conventions, **gotchas**, verification checklist |
| [docs/CONTENT.md](docs/CONTENT.md) | The catalogue, where the photos came from, how to add a product |
| [docs/VOICE.md](docs/VOICE.md) | **How the site is allowed to talk** — the brand's own Instagram captions, what carries over and what does not, and the claims the catalogue may not make |
| [docs/NOTIFICATIONS.md](docs/NOTIFICATIONS.md) | **How Cheria learns an order arrived** — why not Instagram, the Telegram group, and the one edit that switches the order form on |
| [docs/SEO.md](docs/SEO.md) | **What Georgian search actually asks** — the keyword data behind every `<title>`, the structured-data graph, and the domain move |

Seven things that bite newcomers:

1. **Georgian Mtavruli capitals are written literally** (`ᲛᲗᲐᲕᲐᲠᲘ`). Unicode
   defines no uppercase mapping for Mkhedruli, so `text-transform: uppercase`
   is unreliable and is reserved for `:lang(en)`.
2. **`src/app/fonts.ts` is load-bearing.** `axes: ["wdth"]` must not sit next to
   a `weight` property, and the FiraGO files in `public/fonts/` are a custom
   Georgian subset — the npm package ships Latin only.
3. **The knit textures are SVG *masks*, not background images.** That is what
   lets one tile serve twelve yarn colours. Don't convert them to coloured SVGs.
4. **After replacing any file in `public/products/`, `rm -rf .next`.** The image
   optimizer caches for 31 days and a browser hard reload will not clear it.
5. **There are no prices, sizes or ratings, on purpose.** The brand has never
   published any of them, so `price`, `sizes`, `details.sizing` and `rating`
   are optional and unset: `Price.tsx` renders nothing and neither the size
   picker nor the ratings line renders at all. Don't invent numbers to fill a
   gap — a dev assertion flags all of them. More generally, don't write a
   sentence the catalogue cannot back; see docs/VOICE.md. PROJECT.md open
   questions #1 and #2.
6. **Ask `src/content/source.ts` for data.** Components never import
   `src/content/data/` directly; that seam is what lets Phase 3 swap in a CMS
   without touching a component. `src/lib/yarn.ts` is the one documented
   exception and is re-exported from the seam.
7. **Two axes, no third level.** A product has exactly one `categoryId` and any
   number of `motifIds`. "ვარსკვლავიანი ბალაკლავა" is the intersection of the
   two, not a sub-route.

Commands: `pnpm dev` · `pnpm build` · `pnpm exec tsc --noEmit` · `pnpm lint`.
