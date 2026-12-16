# Content: products and photography

## The catalogue

`src/lib/products.ts` holds five products. Each has `slug`, `name`, `category`,
`blurb`, `price`, optional `compareAt`, `colorways`, `colorShots`, `sizes`,
`images`, `availability`, `leadTime`, `badge`, `rating` and a `details` block
(`materials` / `care[]` / `sizing` / `shipping`).

| slug | name | photos | colourways |
|---|---|---|---|
| `sunflower-set` | მზესუმზირის ნაკრები | 5 | moss, marigold |
| `star-hat` | ვარსკვლავიანი ქუდი | 5 | moss, marigold, wine, petrol |
| `starfish-set` | ზღვის ვარსკვლავის ნაკრები | 5 | ecru, rust |
| `flower-bag` | ყვავილის ჩანთა | 5 | bubblegum, violet |
| `star-gloves` | ვარსკვლავის ხელთათმნები | 4 | moss, petrol, wine, rust |

> **Prices and size charts are placeholders.** They are market-rate estimates,
> not the brand's numbers. See the open questions in [PROJECT.md](./PROJECT.md).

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
2. Append an entry to `PRODUCTS` in `src/lib/products.ts`. Georgian `alt` text
   on every image — it ships to screen readers and to search.
3. Every id in `colorways` must exist in `src/lib/yarn.ts`. Adding a new yarn
   means adding it to `yarn.ts` **and** `@theme` in `globals.css`.
4. `colorShots` must be the same length as `colorways`, each value a valid index
   into `images`.
5. `generateStaticParams` picks the slug up automatically — no route to add.
6. `rm -rf .next`, `pnpm build`, then look at the card and the PDP in a browser.

---

See also: [ARCHITECTURE.md](./ARCHITECTURE.md) for the data model and the
image-cache gotcha.
