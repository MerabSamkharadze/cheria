# Cheria Fotine — project brief

A catalogue e-commerce site for **ჩერია ფოტინე** ([@cheria_fotine](https://www.instagram.com/cheria_fotine/)),
a Georgian handmade-crochet brand. Georgian-first, built with Next.js.

## Why this site exists

The brand's problem is a conversion leak, not a reach problem. Research on the
account (94 posts, ~100 reels, 1.67M reel views, 6,293 followers) found:

- **0.38%** view-to-follower conversion — the content works, the sales channel doesn't.
- **No price is published anywhere.** Not in a single post or caption.
- Orders happen **only in DMs**, and the most frequent comments are literally
  *"ფასი?"* ("price?") and *"ვერ გწერთ"* ("I can't message you").
- No catalogue, no size chart, no shipping information — yet commenters ask
  "do you ship to Germany?" directly in the feed.

So the site's single job: **be the place a person lands after a reel** — sees the
product, the price, the colourways, and can order without a DM.

That framing drives several decisions you should not quietly reverse:

- Prices are visible everywhere, including on cards.
- `leadTime` ("მზადდება შეკვეთით — 7–10 სამუშაო დღე") is treated as a
  first-class availability state, not an error state. Everything is handmade;
  "in stock" is the exception.
- There is a dedicated shipping story, because international shipping is a
  real unanswered question in the comments.

## Locked decisions

| Topic | Decision |
|---|---|
| Ordering | **Order request**, not instant payment. Cart → form → stored order + notification to Cheria. Payment stays offline for now, but the data model leaves a seam for it (`Order.paymentRef`). |
| Content source | **Files in the repo** (TypeScript), behind a content-source seam so a CMS can slot in later without touching components. |
| Languages | Georgian (default) + English. Not yet implemented — see Roadmap. |
| Typography | Noto Sans Georgian Variable (display) + FiraGO (body). Both self-hosted. See [DESIGN.md](./DESIGN.md). |
| Order handoff | Until phase 2 the cart ends in **Instagram DM only** — the list goes to the clipboard and `ig.me/m/cheria_fotine` opens the thread. `wa.me/?text=` *can* prefill a message and was considered; it is set aside because Instagram is the only channel the brand has ever published. Revisit if open question #4 is answered. |
| Database | **Neon Postgres**, provisioned through the Vercel Marketplace on the free tier. Chosen over Supabase — also free, and offered — because a Supabase free project pauses after a week of silence, and the one endpoint that must not fail is the one a quiet week would break. Neon only suspends compute and wakes on the next request. |
| Backend | **Shopify was considered and declined** by the user, deliberately, for design control and cost. This means phases 2–4 are real work, not configuration. Do not re-propose it as a default. |

## Design references the user chose

The user supplied these and they are the standard to measure against:

1. [oakame.com](https://www.oakame.com/en/) — structure, simplicity, scroll mechanics
2. [moooi.com collection](https://www.moooi.com/en/collection?category=accessories) — restraint
3. **[houseplant.com PDP](https://www.houseplant.com/products/ashtray-set-by-seth-1)** — the strongest signal. The user later said explicitly: *make the header and the visuals resemble this.* The current header and product page are modelled on it.
4. [simplychocolatecph.com](https://www.simplychocolatecph.com/) — fonts (heavy, condensed)
5. [cowboy.com](https://cowboy.com/) — home page

## Where the work stands

**Done — a working visual prototype:**

- Design tokens, self-hosted Georgian fonts, the knit-texture CSS system
- houseplant-style sticky header
- Home page: photo hero, trust strip, product grid, one knit-texture band
- PDP at `/product/[slug]`: sticky gallery with thumbnails, colourway swatches
  wired to the gallery, quantity stepper and three accordions. The size picker
  and the ratings line are gone with the data behind them; the trust row is one
  line, because one shipping claim is all the catalogue can back.
- 8 products with 4–5 real Instagram photos each (see [CONTENT.md](./CONTENT.md))

- Two-axis classification: 8 categories at `/shop/[category]` and 13 motif /
  season collections at `/collections/[slug]`, both prerendered
- A functional header: working links, a houseplant-style mega-menu with live
  counts, a mobile drawer (there was no mobile navigation at all before), and
  active-route marking
- A footer carrying the whole taxonomy, plus `/shipping` and `/care`
- URL-driven filtering and sorting, read on the server
- `src/content/source.ts` — the content seam the CMS phase swaps out
- A home page art-directed as **editorial + collage** (the brand's chosen
  direction): oversized type, a magazine index of the whole catalogue, pasted
  and tilted photographs, paper grain, motifs used as stickers. CSS only —
  LCP 240 ms, zero layout shift. See DESIGN.md.
- Three silent 4 s loops from the brand's own Instagram, one picked per visit
  in the statement band. Nothing — not even the poster — is fetched unless the
  visitor scrolls that far, and reduced motion gets a still.
- **The order path.** A cart in `localStorage` (references, not copies — see
  ARCHITECTURE.md), a header count, a Radix drawer, `/cart`, and the one
  control that can complete an order today: it copies the list — piece,
  colourway, quantity and a link to each piece, plus an optional note — and
  opens the DM, because Instagram has no way to prefill a message. The PDP's „კალათაში დამატება"
  used to say „დაემატა ✓" and add nothing; the heart on a card used to forget
  on every navigation. Both are real now, and saved pieces are listed on
  `/cart`.
- **The launch pass.** A share card for every route that is not a product
  page — until it, a link pasted into a bio or a story rendered as a grey
  box, which for a site whose whole job is to be landed on from a reel was
  the quietest possible failure. Plus `sitemap.xml` built from the catalogue
  (empty facets excluded, on the same grounds they are kept out of the nav),
  `robots.txt`, and Vercel Analytics + Speed Insights, because the brief
  opens on a conversion number and nothing here could measure it.
- **Phase 2's plumbing.** A Neon Postgres database (free tier, Frankfurt),
  one `orders` table, `POST /api/orders` that refuses on shape, on the
  catalogue's own truth and on volume, the `/order` form and the
  `/order/confirmed/[id]` receipt. Verified end to end: a submitted form
  clears the cart, stores the row and renders it back, Georgian intact.
- **A minimal admin.** `/admin/orders` behind HTTP Basic auth in the
  project's first `proxy.ts`: every order newest-first with its items,
  colourways and the buyer's details, and one verb — move it to
  დადასტურებული, გაგზავნილი or გაუქმებული. Unlinked and fails closed: no
  `ADMIN_PASSWORD` on a deployment means 503, not an open page.
- 48 pages prerender; `tsc --noEmit`, `pnpm lint` and `pnpm build` are clean

**Not built yet:** `/contact`, `/sets/[slug]`, i18n routing, two of the three
scroll-motion effects.

**And one thing that is built but switched off.** `/order` works and stores
what it is sent, but `notifyOrder` in `src/lib/notify.ts` is empty — nobody
is told an order arrived, because nobody has said where to tell them (open
question #4). So the site still leads with the DM and the form is linked from
nowhere: an order sitting unseen in a table is worse than a message she will
certainly read. Filling that function in and linking the form are one edit.

**Prices and sizes are deliberately absent from the UI.** Open question #1 below was
never answered, so rather than keep invented numbers on the cards the `price`
field is optional and unset, and the price slot renders nothing. The layout
keeps the slot so real numbers need no redesign — see CONTENT.md for the
one-file path back.

## Roadmap

- **Phase 1 (current)** — design system and fully dressed pages ✓, cart in
  `localStorage` ✓, bilingual — still to do. Out of scope: database,
  notifications, CMS, payment, auth.
- **Phase 2 (current)** — order plumbing. Storage ✓ (Neon Postgres, free
  tier), `POST /api/orders` ✓, the form and the receipt ✓. Still to do: the
  notification to Cheria (blocked on open question #4) and a confirmation to
  the buyer — the latter unblocked on 2026-12-18 by the move to `cheria.ge`,
  since sending mail needs a verified domain. The admin view is done.
  NOTIFICATIONS.md walks the whole order flow and marks the two small gaps
  left in it.
- **Phase 3** — CMS. Replace the body of the content-source module; Cheria adds
  products, colours, photos and prices herself.
- **Phase 4** — payment. Georgian acquiring (BOG/TBC) for local, an international
  provider for the diaspora.

## Open questions — need answers from the brand

These are blocking a real launch, and no agent should invent answers for them:

1. **Real prices.** Nothing in 94 posts carries a price. Everything currently in
   `src/lib/products.ts` is a market-rate estimate and is explicitly placeholder.
2. **Real size chart.** Handmade pieces are often one-size; some have child/adult
   variants. Every measurement we had was our own estimate, so sizes were
   removed from the UI on the same grounds as prices — `sizes` and
   `details.sizing` are optional and unset, and the picker does not render.
   Supplying real ones is a data-only change.
3. **A proper photoshoot.** See the photography constraint in [CONTENT.md](./CONTENT.md).
4. **Where should an order notification go?** Telegram, most likely — she
   has it, and [NOTIFICATIONS.md](./NOTIFICATIONS.md) has the plan and the
   three-minute setup. Instagram cannot do it: Meta's API only lets a
   business answer someone who wrote first. Until this is answered,
   `notifyOrder` stays empty and `/order` stays unlinked.
5. **Is there a WhatsApp or Viber number, or an email?** Not blocking, but it
   is the one answer that would let an order leave the site complete without
   a backend: `wa.me/?text=` carries the drafted list into the thread, where
   Instagram cannot. Today the clipboard stands in for that.

## Related documents

- [VOICE.md](./VOICE.md) — how the site is allowed to talk: the brand's own
  captions, what carries over from Instagram and what does not
- [DESIGN.md](./DESIGN.md) — palette, typography, layout, motion, Georgian text rules
- [ARCHITECTURE.md](./ARCHITECTURE.md) — stack, file map, conventions, gotchas
- [CONTENT.md](./CONTENT.md) — products, photo pipeline, how to add a product
- [NOTIFICATIONS.md](./NOTIFICATIONS.md) — the plan for open question #4: why
  Instagram cannot be the doorbell, and what Telegram takes
