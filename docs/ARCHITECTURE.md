# Architecture and conventions

## Stack (verified installed, 2026-12-17)

```
next          16.5.2        App Router, Turbopack
react         19.3.1
tailwindcss   4.3.3         + @tailwindcss/turbopack
typescript    5.9.3
eslint        10.17.0       + eslint-config-next 16.5.2
lucide-react  1.92.0        icons
clsx          2.1.1   \     cn() helper
tailwind-merge 3.7.3  /

node 24.21.0 · pnpm 12.4.2
```

Nothing else is installed. No animation library, no UI kit, no state manager.

> **Read `node_modules/next/dist/docs/` before writing Next.js code.** This
> version has breaking changes relative to most training data — see [AGENTS.md](../AGENTS.md).

## Next.js 16 specifics already handled

| Change | Status here |
|---|---|
| `middleware.ts` → `proxy.ts` (export `proxy`) | not used yet — remember when adding i18n routing |
| `<Image priority>` deprecated → `preload` | hero uses `preload loading="eager" fetchPriority="high"` |
| `images.qualities` now required | `[60, 75, 90]` in `next.config.ts`; off-list values coerce to nearest |
| Async `params` | `await params`, typed via the global `PageProps<"/product/[slug]">` |
| `cacheComponents: true` | enabled — see the `instant` gotcha below |
| `partialPrefetching: true` | enabled |

### TypeScript version

`typescript@5.9.3` is installed. **Do not run `pnpm add -D typescript@latest`.**
npm `latest` is 7.x, which is rewritten in Go and has no JS compiler API;
`next build` would pass while `eslint` collapses, because `typescript-eslint`'s
peer range is `>=4.8.4 <6.1.0`. Stay on 5.x (or 6.x) until typescript-eslint
supports 7.

## File map

```
src/
  app/
    layout.tsx              lang="ka", font variables on <html>, <Header/>, themeColor
    fonts.ts                next/font loaders — read the comments before editing
    globals.css             @theme tokens + the knit utility system — see DESIGN.md
    page.tsx                home: photo hero, trust strip, product grid, knit band
    product/[slug]/page.tsx generateStaticParams + breadcrumb + ProductDetail + related
  components/
    layout/Header.tsx       sticky houseplant-style header
    commerce/ProductCard.tsx    grid card: photo, badge, save, price, swatches, availability
    commerce/ProductDetail.tsx  the PDP buy column + sticky gallery
    texture/KnitSurface.tsx     polymorphic knit surface; takes yarn | stitch | gauge | quiet | as
    texture/Motif.tsx           inline SVG: star, sunflower, daisy, heart, snowflake
  lib/
    products.ts             the catalogue — see CONTENT.md
    yarn.ts                 the 12 yarn colours — authoritative
    cn.ts                   clsx + tailwind-merge
public/
  fonts/firago-{400,500,700}.woff2    self-built Georgian subset — do not replace
  products/<slug>/{1..5}.jpg          1200×1500, 4:5
```

### Planned structure (from the approved plan, not yet built)

Routes go under `[locale]` (`ka` | `en`) when i18n lands. The intended map is
`/`, `/shop`, `/shop/[category]`, `/product/[slug]`, `/sets/[slug]`, `/cart`,
`/order`, `/order/confirmed/[id]`, and static `/about`, `/care`, `/shipping`,
`/contact`.

**The key seam: `src/content/source.ts`.** Components should ask it for data and
never import data files directly. Phase 3 swaps that module's body for CMS calls
without touching a single component. Today `src/lib/products.ts` plays both
roles; when the catalogue grows, split it into `source.ts` + `data/`.

## Data model

Today's shape is in `src/lib/products.ts`. The fuller Zod schema the plan
targets (`src/content/schema.ts`) is the contract a CMS must satisfy later:

```ts
ColorSwatch  = { id, name: {ka,en}, hex, yarn?: string }
Size         = { id, label: {ka,en}, note?: {ka,en} }
Motif        = { id, name: {ka,en} }
Category     = { id, slug, name: {ka,en}, intro: {ka,en}, image, parent?: id }

Money        = { amount: number, currency: "GEL" }   // integer tetri, never float
Availability = "in_stock" | "made_to_order" | "sold_out"
LeadTime     = { minDays: number, maxDays: number }

Variant      = { id, colorId, images[], availability, leadTime?, priceOverride?, sizeIds[] }
Product      = { id, slug, name:{ka,en}, categoryId, motifIds[], description:{ka,en},
                 care:{ka,en}, materials:{ka,en}, basePrice: Money, variants: Variant[],
                 featured?: boolean }
ProductSet   = { id, slug, name:{ka,en}, itemRefs: {productId, variantId?}[],
                 setPrice: Money, savingNote?: {ka,en} }

OrderItem    = { kind: "product"|"set", refId, variantId?, sizeId?, qty, unitPrice: Money }
Customer     = { name, phone, email?, city, address?, country, note? }
Order        = { id, createdAt, locale, items: OrderItem[], subtotal: Money,
                 customer: Customer, status: "requested"|"confirmed"|"shipped"|"cancelled",
                 paymentRef?: string }
```

Two things in there come from the brand's reality and would be missing from a
generic e-commerce model:

- **`ProductSet`** — Cheria sells in bundles ("ორეული", "სამეული", "ოთხეული").
  A set is its own entity with its own price, not a discount on a basket.
- **`LeadTime`** — everything is hand-knitted. "მზადდება 5–7 დღეში" is as
  legitimate a state as "in stock" and gets its own treatment on the PDP
  (marigold dot instead of moss).

## Conventions

- **Georgian is the content language.** Every user-facing string is Georgian.
  Mtavruli is written literally — see [DESIGN.md](./DESIGN.md).
- **Code comments are English** and explain *why*, not *what*. Several comments
  in `fonts.ts` and `globals.css` encode findings that are expensive to
  rediscover; keep them when you edit those files.
- `cn()` from `src/lib/cn.ts` for every conditional class.
- Client components are marked `"use client"` and kept at the leaves
  (`ProductCard`, `ProductDetail`). Pages stay server components.
- Prices are plain integers in GEL in the prototype data (`55`, `140`). The Zod
  model above moves to integer tetri — migrate deliberately, not by accident.

## Gotchas — things that already cost a debugging session

1. **`<Image fill>` needs a positioned parent.** In `ProductCard` the image sits
   inside a `<Link>`, which is `position: static` by default — the image
   escaped its box until the link got `relative`. The dev log says
   *"has 'fill' and parent element with invalid 'position'"*; believe it.

2. **`cacheComponents: true` + reading `params` outside Suspense** throws
   *"Next.js encountered URL data during prerendering"*. `/product/[slug]`
   declares `export const instant = false`, which is the right answer here
   because `generateStaticParams` prerenders every slug — there is no shell to
   stream ahead of the params read.

3. **The image optimizer cache survives a file swap.** `minimumCacheTTL` is
   31 days, so replacing `public/products/x/1.jpg` while keeping the path makes
   the old image keep rendering. `rm -rf .next` and restart; a browser hard
   reload alone will not do it.

4. **Circular CSS variable.** Naming a next/font variable the same as a `@theme`
   token (`--font-body: var(--font-body), ...`) produces a silent circular
   reference. next/font vars are `--font-firago` / `--font-noto-geo`; theme
   tokens are `--font-body` / `--font-display`. Keep them distinct.

5. **CSS specificity vs. the knit utilities.** A later rule with equal
   specificity that sets the `background` *shorthand* wipes both the mask colour
   and the yarn colour on a `knit-surface`. Set `background-color` explicitly,
   or let `--yarn` do it.

6. `create-next-app` refuses to scaffold into a directory containing *any*
   conflicting file — including a stray `README.md` or a dotfile backup. Move
   them fully outside the project, not just rename them.

## Commands

```bash
pnpm dev          # http://localhost:3000
pnpm build        # must pass before you call anything done
pnpm exec tsc --noEmit
pnpm lint
```

Build currently emits 9 static pages: `/`, `/_not-found`, and the 5 product
pages plus the `[slug]` shell.

## Verification checklist

Before declaring a phase done:

1. `pnpm build` passes and `tsc --noEmit` is clean.
2. Open `/` and a PDP in the browser and *look at them* — the texture and crop
   work is not verifiable from the type system.
3. Georgian renders in FiraGO, not a system fallback (DevTools → Computed →
   `font-family`). Mtavruli strings render as capitals.
4. 390px wide: no horizontal scroll, the buy button is reachable.
5. DevTools → Rendering → `prefers-reduced-motion: reduce`: all motion stops,
   all content stays visible.
6. The dev server log is free of Image and routing warnings.
7. Lighthouse: Performance ≥ 90, Accessibility ≥ 95 on `/` and a PDP.
