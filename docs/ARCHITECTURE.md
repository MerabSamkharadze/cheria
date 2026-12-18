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
@radix-ui/react-dialog 1.3.4  mobile nav drawer, filter sheet, cart drawer
@vercel/analytics      2.0.1  \  page views + Core Web Vitals,
@vercel/speed-insights 2.1.1  /  silent off Vercel
@neondatabase/serverless 1.2.2  Postgres over HTTP — the orders table
zod                    4.6.7  ONE job: the /api/orders body. See below.

node 24.21.0 · pnpm 12.4.2
```

No animation library, no UI kit, no state manager, no ORM.

Radix Dialog is the one runtime dependency added since init, and only for the
case DESIGN.md explicitly carved out: a drawer needs a focus trap, `inert`
background, scroll lock, Escape and focus restore, and every bug there is an
accessibility regression on the primary mobile navigation. One install covers
both the nav drawer and the filter sheet.

The two Vercel packages are the only dependencies that are not about
rendering a page. PROJECT.md opens on a measured claim — 0.38% of reel views
became followers — and nothing else in this repo can say whether the site
moved it. They are inert off Vercel and need Web Analytics and Speed Insights
switched on in the project's dashboard.

> **Read `node_modules/next/dist/docs/` before writing Next.js code.** This
> version has breaking changes relative to most training data — see [AGENTS.md](../AGENTS.md).

## Next.js 16 specifics already handled

| Change | Status here |
|---|---|
| `middleware.ts` → `proxy.ts` (export `proxy`) | **in use** — `src/proxy.ts` does Basic auth for `/admin/*` and nothing else. Its matcher is why the catalogue still answers from the CDN. When i18n adds locale routing it must *extend* this file, not replace it: one proxy per project, and dropping the auth branch while adding a redirect would publish every customer's phone number. |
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
  proxy.ts                  Basic auth for /admin — the project's only proxy
  app/
    layout.tsx              lang="ka", font variables on <html>, <Header/>, themeColor
    fonts.ts                next/font loaders — read the comments before editing
    globals.css             @theme tokens + the knit utility system — see DESIGN.md
    favicon.ico             16/32/48 tab icon  \
    icon.png                96×96 — Google's     } generated — `pnpm icons`
    icon.svg                vector tab icon     /
    apple-icon.png          180×180 iOS icon
    page.tsx                home: photo hero, trust strip, product grid, knit band
    not-found.tsx           branded 404
    shop/page.tsx           category tiles + the whole catalogue, filtered
    shop/[category]/        the collection page + loading.tsx
    collections/page.tsx    motif + season directory
    collections/[slug]/     same shape as a category + loading.tsx
    shipping/, care/        thin help pages the footer links to
    cart/page.tsx           the order list — static half only; the list is browser-only
    admin/orders/page.tsx   the order list + the one mutation; behind proxy.ts
    api/orders/route.ts     POST only — shape, catalogue truth, flood brake
    order/page.tsx          the order form — NOT linked anywhere yet, see the file
    order/confirmed/[id]/   the receipt; reads the row, streams it under a static shell
    opengraph-image.tsx     the share card every route inherits but the PDPs
    og-copy.ts              its two strings — the font subsets are cut from them
    sitemap.ts, robots.ts   built from the catalogue; both read lib/site.ts
    product/[slug]/page.tsx generateStaticParams + breadcrumb + ProductDetail + related
  content/                  THE CONTENT LAYER — see "The seam" below
    types.ts                Category, Collection, Product + the id unions
    source.ts               the seam; also holds the dev integrity assertions
    query.ts                pure filter/sort/count functions (no React, no Next)
    navigation.ts           nav/mega-menu/footer model, derived from the catalogue
    data/{products,categories,collections}.ts
  components/
    layout/Header.tsx           moss utility strip + sticky paper bar; MegaMenu, MobileNav, ActiveMark are client leaves
    layout/BrandMark.tsx        the daisy (shared with the app icons) + the Mtavruli Wordmark (shared with the drawer)
    layout/Footer.tsx           dark band, DM call-to-action, full taxonomy
    layout/AdminLink.tsx        client leaf: the orders link, only for the signed-in admin
    layout/Breadcrumb.tsx       shared by PDP, category, collection, help pages
    layout/ProsePage.tsx        the /shipping and /care layout
    editorial/PastedPhoto.tsx   photo + offset rule + tilt + index caption
    editorial/PastedLoop.tsx    client: silent clip, starts only when visible
    editorial/IndexRow.tsx      one line of the magazine contents index
    collection/CollectionHero.tsx + CategoryTile + EmptyCategory
    collection/FilteredResults.tsx  server: reads searchParams, builds facets
    collection/FilterControls.tsx   client: WRITES the URL only — never reads it
    commerce/ProductCard.tsx    grid card: photo, badge, save, price slot, swatches, availability
    commerce/ProductGrid.tsx    the grid + its skeleton
    commerce/Price.tsx          the single place prices render — see CONTENT.md
    commerce/{Badge,AvailabilityDot}.tsx
    commerce/ProductDetail.tsx  the PDP buy column + sticky gallery
    commerce/cart/CartProvider.tsx  the store + the catalogue index, mounted in the root layout
    commerce/cart/CartButton.tsx    header trigger + count badge
    commerce/cart/CartDrawer.tsx    Radix sheet, MobileNav's geometry
    commerce/cart/CartLines.tsx     the rows, shared by the drawer and /cart; EmptyCart
    commerce/cart/CartPageBody.tsx  everything on /cart that needs localStorage
    commerce/cart/OrderHandoff.tsx  the one control that can complete an order today
    commerce/cart/SavedList.tsx     the hearts, where they finally lead somewhere
    commerce/order/OrderForm.tsx    browser-only; native constraints, Zod on the server
    texture/KnitSurface.tsx     polymorphic knit surface; takes yarn | stitch | gauge | quiet | as
    texture/Motif.tsx           inline SVG, 10 motifs — these ARE the collection axis
    ui/Disclosure.tsx           shared trigger+panel primitive (mega-menu, filter, sort)
    ui/InstagramGlyph.tsx       inline brand glyph — lucide 1.x ships none; header + footer
  lib/
    persist.ts              localStorage store factory for useSyncExternalStore
    cart.ts                 the order list: slug + yarn + qty, never a copy of a product
    saved.ts                the hearts
    order.ts                composeOrderMessage() + submitOrder() — the phase-2 seam
    db.ts                   the Postgres handle — lazy, and never a Proxy
    order-schema.ts         Zod for the one untyped boundary
    notify.ts               THE NOTIFICATION SEAM — empty on purpose, read it
    orders.ts               listOrders / setOrderStatus — the admin's two queries
    site.ts                 SITE_URL — metadataBase, sitemap and robots read it
    yarn.ts                 the 12 yarn colours — authoritative
    georgian.ts             toMtavruli(), for dev assertions only — never to render
    cn.ts                   clsx + tailwind-merge
public/
  fonts/firago-{400,500,700}.woff2    self-built Georgian subset — do not replace
  products/<slug>/{1..5}.jpg          1200×1500, 4:5
  og/og-{caps,text}.ttf               share-card subsets — `pnpm og`, see gotcha 24
  og/card-photo.jpg                   528×630 crop for the card — see CONTENT.md
scripts/
  make-icons.mjs                      redraws the four app icons — no deps
  make-og-fonts.mjs                   recuts the share-card subsets — no deps
  db-setup.mjs                        creates the orders table — idempotent
```

### The seam — `src/content/source.ts`

**Components ask `source.ts` for data and never import `src/content/data/`
directly.** Phase 3 swaps that module's body for CMS calls without touching a
single component. This is now built; `src/lib/products.ts` is gone.

`getCartIndex()` is the seam's one projection: the browser cannot read
`src/content/data/`, and the cart stores slugs rather than copies, so the slim
index (slug, name, hero image, availability) is handed to `CartProvider` from
the root layout. A piece renamed in Phase 3 therefore cannot sit in somebody's
cart under its old name.

The one documented exception is `src/lib/yarn.ts`, which stays put because
`globals.css` mirrors it as `--color-yarn-*` and DESIGN.md references it by
path. `source.ts` re-exports it so new code still imports only from the seam.

### Where Zod is, and where it still is not

This document used to say Zod was "deliberately absent — `tsc` proves what it
would, and `schema.ts` is a Phase-3 concern for when data arrives untyped over
a wire". That day came with `POST /api/orders`, which is the first input in
this project that TypeScript cannot reason about: a body from a stranger.
`src/lib/order-schema.ts` is the whole of it, it runs only on the server, and
the browser bundle is unchanged.

**The content layer still has none.** Products, categories and collections are
authored in TypeScript in this repo, so `tsc` really does prove their shape,
and the dev assertions below cover the two things it cannot. When Phase 3's
CMS starts sending that data over a wire, it inherits the argument above — not
before.

`source.ts` also runs integrity assertions under `NODE_ENV !== "production"`:
every `categoryId`/`motifId`/`collectionId` resolves, every colourway exists in
`YARNS`, `colorShots` matches `colorways` in length with in-range indices,
slugs are unique, no product carries a price, and `nameCaps === toMtavruli(name)`.
That last one is the only cheap way to keep Mtavruli authored literally without
typos. **Zod is still deliberately absent** — `tsc` proves what it would, and
`schema.ts` is a Phase-3 concern for when data arrives untyped over a wire.

### Still not built

`/sets/[slug]` (needs `setPrice`; prices are unknown), `/contact`, an admin
view, i18n routing under `[locale]` (`ka` | `en`), the two unbuilt
scroll-motion effects.

`/admin/orders` is reachable from the header's utility strip, but only for
the admin: `proxy.ts` drops a `cheria_admin` cookie on a successful sign-in
and `AdminLink` reads it in the browser. The cookie is a light switch and not
a credential — forging it reveals a link to a page that asks for the password
— and reading it client-side is what keeps the 47 prerendered pages static,
which a server-side cookie read would not. It needs `ADMIN_PASSWORD` set on the deployment
(`vercel env add ADMIN_PASSWORD production`); without it `proxy.ts` answers
503 rather than opening the page, which is the only safe default for a page
that lists customers' phone numbers.

**`notifyOrder` is the one thing phase 2 is missing**, and it is missing an
answer rather than code — see `src/lib/notify.ts`. Until it has a channel,
`/order` exists but is linked from nowhere: an order nobody is told about is
worse than a DM she will certainly read. Wiring the notification and linking
the form are one edit.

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

### The one table that exists

```sql
orders (
  id         uuid primary key,      -- unguessable: /order/confirmed/[id] is a URL
  created_at timestamptz,
  status     text check (requested | confirmed | shipped | cancelled),
  items      jsonb,                 -- [{ slug, yarn, qty }]
  customer   jsonb                  -- { name, contact, place, note? }
)
```

`scripts/db-setup.mjs` creates it and is idempotent. `items` and `customer`
are JSONB rather than child tables because an order request is read once, as
a whole, by one person: nothing queries across items, and the shape still
moves (prices and sizes are unknown). No ORM for one table — when there is a
second and a column has to change under live data, reconsider.

No price column. The order is a request; the figure is agreed in the reply.

Two things in the fuller model come from the brand's reality and would be
missing from a generic e-commerce model:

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

2. **`export const instant = false` on `/product/[slug]` is there for the
   wrong stated reason, and new routes must not copy it.**
   `node_modules/next/dist/docs/messages/blocking-route.md` says plainly that
   `generateStaticParams` *"allows you to await params directly without
   Suspense"* — so prerendering never needed the opt-out. What `instant = false`
   actually silences is **client-navigation** validation (PDP → PDP re-renders
   below the root layout, where nothing catches the `await params`), and it
   also disables static-shell validation for everything beneath it.
   The right fix, used by `/shop/[category]` and `/collections/[slug]`, is a
   `loading.tsx` at the segment. Because every path is prerendered and
   prefetched, that fallback never paints on a direct visit.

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

7. **`tsc --noEmit` fails on new route literals until typegen runs.**
   `PageProps<"/shop/[category]">` does not exist until `next typegen` (or
   `next dev` / `next build`) regenerates `.next/types/routes.d.ts`. Always
   `pnpm exec next typegen && pnpm exec tsc --noEmit`.

8. **`new Date()` during render fails the build under `cacheComponents`.**
   *"Next.js encountered the unstable value `new Date()` while prerendering"*
   — and because the footer is in the root layout, it failed **every** page.
   A copyright year is a build-time constant (`COPYRIGHT_YEAR` in
   `Footer.tsx`); `await io()` inside Suspense or `"use cache"` are the
   documented fixes when the value genuinely has to be live.

9. **The mega-menu dim is portaled to `<body>`, and must stay there.** It is
   `fixed inset-0 z-40` on the body — below the header's `z-50` and the
   utility strip's — so the page darkens while both bars and the open panel
   stay bright. Rendered *inside* the header it has two failure modes, both
   seen: with no offset it dims the header's own content (the header's
   background paints first, then positioned children in z order, and `z-40`
   outranks the plain nav links); with a hard-coded `top` offset it is wrong
   whenever the utility strip above the bar is still on screen, because the
   bar's bottom edge has moved. The panel keeps its own `z-50` inside the
   header: with no z-index it once painted beneath the overlay and the menu
   came out dimmed.

10. **Menus in the root layout must close via `onNavigate`, not an effect.**
    With `cacheComponents`, Activity keeps the layout mounted across
    navigations, so the usual `useLayoutEffect` cleanup never fires. The
    symptom — a menu still open after navigating — looks like a CSS bug.

11. **`notFound()` returns 200, not 404, and that is expected.** With Cache
    Components the prerendered shell is sent first, which fixes the status
    before the slug check runs; Next injects `<meta name="robots"
    content="noindex">` instead, which is what keeps the URL out of search
    results. `loading.md` → "Status codes" documents this, and says a real 404
    needs a slug check in `proxy.ts`. We accept the 200 + noindex.

12. **`eslint-plugin-react-hooks` v7 flags any `*Ref` member access during
    render.** `filter.rootRef` is an error (*"Cannot access refs during
    render"*) even though only the ref object is being passed on. Destructure
    the hook's return value instead — `const { rootRef } = useDisclosure()`.

13. **Nav active state needs scoring, not a boolean.** The nav contains
    overlapping hrefs: `/collections` is a prefix of `/collections/gifts`, and
    `/shop?sort=new` shares a path with `/shop`. A `pathname === href ||
    pathname.startsWith(href + "/")` test lit up *two* items at once on every
    child route. `ActiveMark` scores every nav href against the current URL and
    renders only the highest — which is also what lets a query href win over
    the bare path it sits on. Add a nav item and it is scored automatically;
    just make sure `Header` passes it in `hrefs`.

14. **One underline offset, shared.** `ActiveMark` and `MegaMenu`'s open-state
    rule are the same 2px line and must import `NAV_RULE` rather than each
    writing its own classes. They drifted 9px apart once (`bottom-0` against
    `-bottom-[9px]`, both on `pb-[9px]` items), which drew two rules at two
    heights and left the lower one 8px off the header's bottom hairline,
    reading as a doubled border. Every nav item now fills `--header-h`, so
    `bottom-0` is the bar's bottom edge for all three rules — active, hover
    (`--rule-offset: 0px`) and open.

15. **`paper-grain` and `knit-surface` cannot share an element.** Both define
    `::after`, so the second one silently wins. Put the grain on a wrapper
    around the knit surface — `src/app/page.tsx`'s statement band is the
    worked example.

16. **A `<video>` cannot be stopped by `prefers-reduced-motion`, and
    `preload="none"` loses to `autoplay`.** CSS can hide a video but not pause
    it, and a browser that sees `autoplay` ignores `preload="none"` and
    fetches the file during the initial load. `PastedLoop` therefore checks
    `matchMedia` and starts playback from an IntersectionObserver instead of
    using `autoplay` at all — which is what keeps the clip out of the home
    page's initial load. Measured: 0 video requests before the band scrolls
    into view, LCP 100 ms, CLS 0, +63 KB on first load for the poster.

17. **Anything random must be picked in an effect, never during render.**
    Under `cacheComponents` the home page is prerendered, so a `Math.random()`
    read during render is resolved once at build time and every visitor then
    gets the same "random" result forever — and on a Client Component it also
    breaks hydration, because the server and the browser draw different
    numbers. `PastedLoop` picks inside the IntersectionObserver callback,
    which is both late enough to be per-visit and late enough to defer the
    fetch.

18. **A `z-index: -1` fill needs a stacking context on its own control.**
    `hover-ink` paints its fill as a negative-z `::before`, the same
    construction `pasted` uses. On a bare element that works; on anything with
    a background of its own — every solid button in the site — a negative-z
    child paints *behind the parent's own background* and the fill silently
    does nothing. `isolation: isolate` on the control is what fixes it, and it
    is why that line sits in the utility rather than at the call sites. Same
    trap applies if you ever reach for `z-[-1]` in a component.

19. **`reveal` needs the viewport as its scroller.** The utility animates on
    `animation-timeline: view()`, which measures the element against its
    nearest *scroll container*. Any ancestor with `overflow: hidden` or
    `auto` becomes that container, the element never "enters" it, and the
    section sits at opacity 0 for good. `overflow: clip` (the hero's
    `overflow-x-clip`) does not create a scroll container and is safe. The
    `to` keyframe ends on `translate: none`, not `0 0`: an identity translate
    is still a transform, and a transformed ancestor is the containing block
    for every `position: fixed` descendant.

20. **Forcing a closed `<details>` open takes two declarations, not one.**
    The footer columns are accordions under `sm` and plain columns above it,
    which means the same element has to render open at one width and closed
    at another. Chromium wraps the content in `::details-content` and hides
    it with `content-visibility`; Firefox and Safari hide the children with
    `display`. Writing either rule alone leaves the columns collapsed in half
    the browsers, and `::details-content` is simply ignored where it is not
    supported, so both are safe to ship together. Verified at the breakpoint:
    639px collapsed, 641px open, via `checkVisibility({ contentVisibilityAuto:
    true })` — `getBoundingClientRect()` still reports a height for content
    hidden this way and will tell you it is visible when it is not.


21. **`useSyncExternalStore` needs a cached snapshot *and* a stable server
    snapshot.** Parsing `localStorage` inside `getSnapshot` hands React a new
    array on every call, which it reads as a change — "The result of
    getSnapshot should be cached", then a re-render loop. And the server
    snapshot must be one frozen empty value, not a fresh `[]`. Both live in
    `src/lib/persist.ts`, which is why that factory exists instead of two
    hand-rolled hooks: the cart and the saved list would each have to get it
    right. A failed *write* (private mode, full storage) flips the store to
    memory-only rather than letting the next read snap the cart back to empty.

22. **A `localStorage`-driven *badge* can wait for hydration; a
    `localStorage`-driven *list* cannot.** The header count simply appears
    after hydration — additive, no mismatch, because the server snapshot is
    the empty list. `/cart` is the opposite: the shell would say „კალათაში
    ჯერ არაფერია" to someone holding three pieces and then correct itself.
    `CartPageBody` therefore calls `use(browser())` (React 19.3, exported
    from `react-dom`), which suspends during prerender so the page's Suspense
    fallback becomes the served HTML. Everything worth indexing stays above
    that boundary. Verified: the empty-state string is absent from
    `curl localhost:3000/cart`, and the route still builds `○ (Static)`.

23. **Copy-then-open has to stay one browser navigation.** The order handoff
    writes the clipboard and opens the DM. `window.open()` after an `await`
    is exactly what pop-up blockers stop, and awaiting the clipboard before
    navigating invites `NotAllowedError` once the document loses focus to the
    new tab. So the control is an `<a target="_blank">` whose `onClick`
    starts the write synchronously and never calls `preventDefault` — the
    browser does the navigation itself. Verified in Chrome: the list is on
    the clipboard after the DM tab opens.


24. **`next/og` reads ttf, otf and woff — never woff2, which is every font
    in this repo.** Satori cannot use `public/fonts/firago-*.woff2` or the
    next/font copy of Noto, so the share card carries its own pair of TTFs in
    `public/og/`, cut by `pnpm og` to exactly the characters in
    `src/app/og-copy.ts` at the axis positions the header uses. Two
    consequences: a word added to the card without re-running `pnpm og`
    renders as **nothing at all** — Satori drops glyphs it has no outline
    for, silently — and the whole card, fonts and photograph included, has a
    500 KB budget, which is why the photo is a pre-cropped 528×630 at 80 KB
    and not the 1200×1500 original.


25. **A Server Action is not a side door around the proxy matcher.** The
    admin's status buttons post to `/admin/orders` itself, so `src/proxy.ts`
    guards the mutation exactly as it guards the page — verified: the same
    POST returns 401 without credentials and 200 with them. Had the action
    lived on a route outside the matcher, the page would have been locked
    and the write open.

26. **Next's no-JS Server Action path wants multipart and an `Origin`.** A
    `application/x-www-form-urlencoded` POST carrying the `$ACTION_ID_…`
    field returns a cheerful 200 and silently does nothing; the same request
    as `multipart/form-data` with `Origin` set runs the action. Worth
    knowing before concluding from a 200 that a mutation fired — and worth
    knowing that the CSRF check is what makes a missing `Origin` a no-op.


## Commands

```bash
pnpm dev          # http://localhost:3000
pnpm build        # must pass before you call anything done
pnpm exec next typegen && pnpm exec tsc --noEmit   # typegen FIRST — gotcha 7
pnpm lint
pnpm icons        # redraw favicon.ico, icon.png, icon.svg, apple-icon.png
pnpm og           # recut the share card's font subsets after editing og-copy.ts
pnpm db:setup     # create the orders table (needs .env.local — `vercel env pull`)
```

Build currently emits 48 pages: `/`, `/_not-found`, `/about`, `/cart`,
`/shop`, `/collections`, `/shipping`, `/care`, the icons, `/opengraph-image`,
`/sitemap.xml`, `/robots.txt`, 8 categories, 13 collections, the 8 product
pages and the three `[param]` shells.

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
