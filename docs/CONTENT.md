# Content: products and photography

## The catalogue

`src/content/data/products.ts` holds the products; components reach them
through `src/content/source.ts` and never import the data file directly.
Each has `slug`, `name`, `categoryId`, `motifIds[]`, `collectionIds[]`,
`blurb`, optional `price` / `compareAt`, `colorways`, `colorShots`, `sizes`,
`images`, `availability`, `leadTime`, `badge`, `addedAt`, `rating` and a
`details` block (`materials` / `care[]` / `sizing` / `shipping`).

| slug | name | categoryId | motifIds | photos | colourways |
|---|---|---|---|---|---|
| `star-balaclava` | ვარსკვლავიანი ბალაკლავა | `balaclavas` | star | 4 | moss, petrol, wine |
| `classic-balaclava` | კლასიკური ბალაკლავა | `balaclavas` | — | 4 | wine, violet, powder, bubblegum |
| `sunflower-set` | მზესუმზირის ნაკრები | `sets` | sunflower, granny-square | 5 | moss, marigold |
| `star-hat` | ვარსკვლავიანი ქუდი | `hats` | star, sunflower, granny-square | 5 | moss, marigold, wine, petrol |
| `starfish-set` | ზღვის ვარსკვლავის ნაკრები | `summer` | starfish | 5 | ecru, rust |
| `flower-bag` | ყვავილის ჩანთა | `bags` | lily | 5 | bubblegum, violet |
| `star-gloves` | ვარსკვლავის ხელთათმნები | `gloves` | star | 4 | moss, petrol, wine, rust |
| `granny-cardigan` | გრანი-კვადრატების ჟაკეტი | `knitwear` | granny-square | 4 | rust, moss, ecru |

`starfish-set` is a set of summer pieces and a product has exactly one
`categoryId`; `summer` wins because it is the only summer item the shop has,
and the set still reaches `/collections/starfish` through `motifIds`.

> **There are no prices.** Everything the catalogue used to carry was a
> market-rate estimate, and the brand has never published a price — see open
> question #1 in [PROJECT.md](./PROJECT.md). `price` is optional and absent,
> and `Price.tsx` renders **nothing** when it is missing. Size charts are
> still assumptions too.

### Re-enabling prices

One change: add `price` (and optionally `compareAt`) back to entries in
`src/content/data/products.ts`. `src/components/commerce/Price.tsx` already
handles both states, the card reserves the slot, and the PDP button picks the
total back up. Then delete the "no price" assertion in `source.ts` and add
`price-asc` / `price-desc` to `SORTS` in `src/content/query.ts`.

## The taxonomy

Two axes. **Type** → `/shop/<slug>`, **motif or season** → `/collections/<slug>`.
There is no third level: "ვარსკვლავიანი ბალაკლავა" is the *intersection* of
`categoryId: "balaclavas"` and `motifIds: ["star"]`, not a sub-route — seven
variants over four products would be six near-empty pages.

| category | name | Mtavruli | category | name | Mtavruli |
|---|---|---|---|---|---|
| `balaclavas` | ბალაკლავები | `ᲑᲐᲚᲐᲙᲚᲐᲕᲔᲑᲘ` | `bags` | ჩანთები | `ᲩᲐᲜᲗᲔᲑᲘ` |
| `hats` | ქუდები | `ᲥᲣᲓᲔᲑᲘ` | `knitwear` | ჯემპრები | `ᲯᲔᲛᲞᲠᲔᲑᲘ` |
| `gloves` | ხელთათმნები | `ᲮᲔᲚᲗᲐᲗᲛᲜᲔᲑᲘ` | `summer` | ზაფხული | `ᲖᲐᲤᲮᲣᲚᲘ` |
| `scarves` | შარფები | `ᲨᲐᲠᲤᲔᲑᲘ` | `sets` | კომპლექტები | `ᲙᲝᲛᲞᲚᲔᲥᲢᲔᲑᲘ` |

The dossier lists nine groups; two are deliberately not categories.
**ამიგურუმი** is abandoned, so a shop category for it is a dead end — it
belongs in the `/about` story. **ბავშვის აქსესუარები** is, in the dossier's own
words, "იგივე მოდელები პატარა ზომებში" — a size that cuts across everything,
so it is the `kids` collection.

Collections: ten motifs (`star`, `sunflower`, `daisy`, `heart`, `snowflake`,
`granny-square`, `starfish`, `leaf`, `fox`, `lily`) whose membership is
**derived** from `motifIds`, plus three curated edits (`winter-2026`, `gifts`,
`kids`) whose membership is **explicit** via `collectionIds`. Every motif id
must also have a glyph in `Motif.tsx` — the dev assertions check this.

## What still needs photographing

Seven of the eight categories now have something in them. `scarves` does not,
and the reason is worth recording because it caps every future extraction
round — see "One cover, many posts" below.

| category | have | want | notes |
|---|---|---|---|
| `balaclavas` | 2 | 4 | hero product — heart and daisy versions still unshot |
| `hats` | 1 | 4 | beret, bucket, pompom / fox |
| `scarves` | **0** | 2 | **blocked** — the sunflower scarf has one usable frame |
| `gloves` | 1 | 2 | closed mittens — asked for directly in the comments |
| `bags` | 1 | 2 | the net market bag |
| `sets` | 1 | 3 | the daisy balaclava + gloves pair has 2 frames |
| `knitwear` | 1 | 2 | — |
| `summer` | 1 | 2 | ecru beret or mesh |

### One cover, many posts — the real ceiling on grid extraction

A grid tile is one cover image per post, so a product needs *n* separate posts
to get *n* photos. That is the documented constraint, but there is a sharper
one underneath it: **the brand reuses the same cover across many reel posts.**

Measured on 2026-12-17: 32 downloads across 32 distinct post URLs produced
**17 distinct images**. The sunflower granny-square scarf appears in eight
posts and every one serves the byte-identical cover, which is why `scarves` is
still empty — one frame is not a product gallery.

Two failure modes to avoid when repeating this:

1. **The virtualised grid recycles `<img>` nodes.** The accumulator in the
   pipeline above will happily record another post's image against an anchor
   that is mid-recycle. Only record an anchor once its own `<img>` reports
   `complete && naturalWidth > 100`, and never overwrite an entry. Without
   that guard a single grab produced five "different" posts sharing one cover.
2. **Distinct URLs do not mean distinct images.** Signed CDN URLs differ per
   request (`_nc_gid`, `_nc_ohc`, `oh`). Always md5 the downloaded files
   before assigning them to products.

So the honest answer for the thin categories is a photoshoot, not more
scraping — which is what PROJECT.md's open question #3 already says.

A planned-but-unshot product lives in this table, **not** in `PRODUCTS` —
that keeps `pnpm build` green and the `colorShots` invariants true at every
commit. An empty category renders `EmptyCategory`, never a blank grid.

### `colorShots` — colour swatch → gallery image

`colorShots[i]` is the index into `images` that actually shows colourway `i`.
Both `ProductCard` (hover/focus/click on a swatch) and `ProductDetail`
(click on a swatch) read it.

Only `flower-bag` and `star-hat` were photographed in more than one yarn, so
most entries point back at the hero. **That is deliberate** — pointing a
colourway at an unrelated frame is worse than showing the hero. Do not
"fix" the duplicate zeros by scattering them across images.

```ts
// flower-bag: pink is images[0], purple is images[1]
colorways:  ["bubblegum", "violet"],
colorShots: [0, 1],
```

## Where the photos came from

All images in `public/products/` are real frames from
[@cheria_fotine](https://www.instagram.com/cheria_fotine/), showing Fotine
modelling the pieces. The user asked for a minimum of 4 photos per product.

**The constraint, stated honestly:** the feed is ~85 reels, ~8 carousels and
1 still photo. There is no bank of 4 catalogue stills per product. What exists:

- A deliberate **studio series on an olive crumpled-paper backdrop** — this is
  the brand's own shoot and reads like catalogue photography. Most of the
  current images come from here.
- Reel cover frames from outdoor clips, 864×2144 at best.

Because the brand's reels pan slowly, several cover frames from the *same* clip
differ by only a few degrees. The selection prioritised genuinely different
compositions (full-body / detail / top-down / profile) over frame count.

**A dedicated photoshoot is still required before launch.** This was risk #3 in
the approved plan and it has not gone away.

### The extraction pipeline (reproducible)

If you need more photos, this is what worked. The private Instagram API is
blocked, so everything goes through the rendered DOM.

1. Open `https://www.instagram.com/cheria_fotine/` in a browser tool.
2. Instagram **virtualises the grid**, so only a window of tiles exists in the
   DOM at a time. Install an accumulator and re-run it after every scroll:

   ```js
   window.__all = window.__all || {};
   window.__grab = () => {
     for (const a of document.querySelectorAll('main a[href*="/reel/"], main a[href*="/p/"]')) {
       const im = a.querySelector('img');
       if (!im || !im.currentSrc) continue;
       const h = a.getAttribute('href');
       if (!window.__all[h] || im.naturalWidth > window.__all[h].w)
         window.__all[h] = { h, u: im.currentSrc, w: im.naturalWidth };
     }
     return Object.keys(window.__all).length;
   };
   window.__grab();
   ```

   Note the images have **no `srcset`** and are **not** wrapped so that
   `img.closest('a')` works — iterate the anchors, not the images.

3. To get the URLs out: a JS eval tool truncates its return at ~1000 chars, and
   long signed CDN URLs blow that instantly. Instead write them into a `<pre>`
   **inside `<main>`** (page-text extraction reads `<main>`, not `<body>`) and
   read them in batches of ~28.

4. Download with the **full** URL. Stripping `ig_cache_key`, `efg`, `_nc_oc`
   etc. returns **403** — the `oh` signature covers them. A `Referer:
   https://www.instagram.com/` header is enough; no cookies needed.

5. Build a local contact sheet to choose frames. Copy the raw files into
   `public/` temporarily and view them at `localhost:3000` — a numbered grid is
   far faster than reading images one at a time. **Delete the temp files after.**

6. Crop to 4:5 with PIL (installed), using a per-image vertical anchor so the
   product survives the crop rather than the ceiling:

   ```python
   from PIL import Image
   im = Image.open(src).convert("RGB")
   w, h = im.size
   ch = round(w * 5 / 4)
   y = round((h - ch) * anchor)          # anchor ≈ 0.36–0.50
   im.crop((0, y, w, y + ch)).resize((1200, 1500), Image.LANCZOS) \
     .save(dst, "JPEG", quality=82, optimize=True, progressive=True)
   ```

   Target `1200×1500`, quality 82, progressive. Current total: 5.4 MB for 24 images.

7. **Clear the optimizer cache** — `rm -rf .next` and restart. Replacing a file
   at an existing path otherwise keeps serving the old image for 31 days.

> **Contact sheets go in `public/_tmp/`, which is gitignored.** The step above
> says "delete the temp files after", which depends on remembering; a path
> nothing can commit is structural. And `rm -rf .next` once **per batch**, not
> per file — the optimizer's 31-day cache survives a file swap.

### Things that did not work

- **Reel video frames.** Canvas capture *does* work (the `<video>` is a
  same-origin `blob:` URL, so the canvas is not tainted), but Instagram only
  serves a **360×640** rendition to the web player and resizing the element does
  not make ABR upgrade it. Too low for a PDP hero; the cover stills are better.
- `ffmpeg` is not available in this environment.
- Canvas pixel sampling of grid *images* is blocked by tooling policy — do
  colour analysis visually from zoomed screenshots instead.

## Adding a product

1. Put 4–5 photos at `public/products/<slug>/{1..5}.jpg`, 1200×1500.
2. Append an entry to `PRODUCTS` in `src/content/data/products.ts`. Georgian
   `alt` text on every image — it ships to screen readers and to search.
3. Set `categoryId` (exactly one) and `motifIds` (zero or more). Those two
   fields are what put the product in the nav, the mega-menu counts, the
   category page and every motif collection — nothing else needs touching.
   Use `collectionIds` only for the curated edits (`winter-2026`, `gifts`,
   `kids`); tagging a motif there is a dev-assertion error.
4. Set `addedAt` (ISO date) — it drives `?sort=new`.
5. **Do not add a `price`.** See above; the dev assertions will flag it.
6. Every id in `colorways` must exist in `src/lib/yarn.ts`. Adding a new yarn
   means adding it to `yarn.ts` **and** `@theme` in `globals.css`.
7. `colorShots` must be the same length as `colorways`, each value a valid index
   into `images`.
8. `generateStaticParams` picks the slug up automatically — no route to add.
9. `rm -rf .next`, `pnpm build`, then look at the card and the PDP in a browser.

Run `pnpm dev` once after editing and read the console: `source.ts` prints a
`[content]` block listing every integrity problem it finds, and silence means
the entry is well formed.

---

See also: [ARCHITECTURE.md](./ARCHITECTURE.md) for the data model and the
image-cache gotcha.
