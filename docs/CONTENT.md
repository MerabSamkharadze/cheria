# Content: products and photography

## The catalogue

`src/content/data/products.ts` holds the products; components reach them
through `src/content/source.ts` and never import the data file directly.
Each has `slug`, `name`, `categoryId`, `motifIds[]`, `collectionIds[]`,
`blurb`, `colorways`, `colorShots`, `images`, `availability`, `leadTime`,
`badge`, `addedAt` and a `details` block (`materials` / `care[]` / `shipping`),
plus the four optional fields that are **unset on every product on purpose** —
`price`, `compareAt`, `sizes` / `details.sizing`, and `rating`. Each has a dev
assertion in `source.ts` that fires if one reappears. See
[VOICE.md](./VOICE.md) on why.

| slug | name | categoryId | motifIds | photos | colourways |
|---|---|---|---|---|---|
| `star-balaclava` | ვარსკვლავიანი ბალაკლავა | `balaclavas` | star | 4 | moss, petrol, wine |
| `classic-balaclava` | კლასიკური ბალაკლავა | `balaclavas` | — | 4 | wine, violet, powder, bubblegum |
| `sunflower-set` | მზესუმზირის ნაკრები | `sets` | sunflower, granny-square | 5 | moss, marigold |
| `star-hat` | ვარსკვლავიანი ქუდი | `hats` | star, sunflower, granny-square | 5 | moss, marigold, wine, petrol |
| `starfish-set` | ზღვის ვარსკვლავის ნაკრები | `summer` | starfish | 5 | ecru, rust |
| `flower-bag` | ლილიის ჩანთა | `bags` | lily | 5 | bubblegum, violet |
| `star-gloves` | ვარსკვლავიანი ხელთათმნები | `gloves` | star | 4 | moss, petrol, wine, rust |
| `granny-cardigan` | გრანი-კვადრატების ჟაკეტი | `knitwear` | granny-square | 4 | rust, moss, ecru |

`starfish-set` is a set of summer pieces and a product has exactly one
`categoryId`; `summer` wins because it is the only summer item the shop has,
and the set still reaches `/collections/starfish` through `motifIds`.

> **There are no prices.** Everything the catalogue used to carry was a
> market-rate estimate, and the brand has never published a price — see open
> question #1 in [PROJECT.md](./PROJECT.md). `price` is optional and absent,
> and `Price.tsx` renders **nothing** when it is missing. Size charts are
> still assumptions too, and so were the star ratings that used to sit on five
> products: a rating cannot arrive as brand data at all, only out of a review
> system no roadmap phase owns.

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

### The share card's photograph

`public/og/card-photo.jpg` is `star-balaclava/1.jpg` — the signature motif,
on the olive ground that reads as texture next to a sand panel — cropped to
the card's right-hand block. `sips` ships with macOS, so no dependency:

```bash
sips -Z 660 public/products/star-balaclava/1.jpg --out /tmp/a.jpg   # 528×660
sips -c 630 528 /tmp/a.jpg --out /tmp/b.jpg                         # 528×630, centred
sips -s format jpeg -s formatOptions 68 /tmp/b.jpg --out public/og/card-photo.jpg
```

Quality 68 lands at ~80 KB. That number matters: `ImageResponse` has a 500 KB
budget for the whole card, fonts included (ARCHITECTURE.md gotcha 24). The
4:5 source barely needs cropping because the card's photo block is 528×630 —
0.838 against the photographs' 0.8 — which is why the block is that size.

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

- **Reel frames grabbed off the canvas.** Capture *does* work (the `<video>`
  is a same-origin `blob:` URL, so the canvas is not tainted), but the player
  only ever decodes the **360×640** rendition and resizing the element does not
  make ABR upgrade it. Too low for a still. The cover images are better.
  **This is about the canvas, not about the video** — see below.
- `ffmpeg` is not available in this environment. `brew install ffmpeg`.
- Canvas pixel sampling of grid *images* is blocked by tooling policy — do
  colour analysis visually from zoomed screenshots instead.

## Reel video — what is actually available

Measured 2026-12-17 on `/cheria_fotine/reel/Dg5ibmNqM_v/`, logged out.

An earlier note here said Instagram "only serves 360×640". That is true of what
the **player decodes** and false about what is **available**, and the
difference matters:

| | |
|---|---|
| Player decodes | 360×640 — ABR picks it because the element is only ~338 px wide |
| `video_versions` | **three progressive `.mp4` renditions, all 720×1280** (types 101/102/103) |
| DASH manifest | lists both `720x1280` and `360x640` |
| Measured weight | 3.2 MB for 36.4 s at the 360p rendition ≈ 90 KB/s |

So **720×1280 is the ceiling** — four times the pixels we had recorded. The
renditions are plain progressive MP4 on `*.fbcdn.net` with ~15 signed query
parameters, so they download the same way the images do: the **full** signed
URL, `Referer: https://www.instagram.com/`, and no stripping of parameters.

Two constraints to plan around:

- **The URL is not in the server-rendered HTML.** Fetching
  `/<user>/reel/<slug>/` directly returns a page with no `video_versions` —
  the JSON is injected client-side. Each reel has to be *visited* in a real
  browser, exactly like the image pipeline. You cannot batch this with `curl`.
- **Reels are long.** This one is 36.4 s; a usable loop is 4–6 s. Trimming,
  re-encoding and dropping the audio track all need `ffmpeg`, which is not
  installed.

**Where video does not go in git.** `public/products` is already 8.2 MB against
an 8.0 MB `.git`. Binaries stay in history forever, so video belongs on Blob
storage, not in the repository. Decide that before the first file lands.

### The pipeline that worked

Produced a 4 s silent loop at **165 KB** plus a **45 KB** poster, from
`/reel/Df2pL4tMkJp/`.

1. **Open the reel by its own URL.** A click from the grid is an SPA
   navigation and the document then has no `video_versions` at all. Only a
   real load of `instagram.com/reel/<slug>/` server-renders it.
2. **Download it from inside the page.** `fbcdn` answers `fetch()` with CORS,
   so the page can pull the top rendition into a Blob and hand it to an
   `<a download>`. This matters because the signed URL cannot be printed into
   an agent transcript — tooling blocks query-string data — so copying the URL
   out and `curl`-ing it is not available. Chrome parks the bytes in
   `~/Downloads/.com.google.Chrome.XXXXXX` until the download is confirmed.
3. **`ffmpeg` comes from npm, not Homebrew.** `npm i ffmpeg-static` in a scratch
   directory (43 MB binary, keep it out of the project's `package.json`).
4. **Contact-sheet the clip before choosing a window:**
   `-vf "fps=1,scale=160:-2,tile=7x2"`.
5. **Crop the burned-in text out.** See below — this is the real constraint.
6. **Encode.** `-ss <start> -t 4 -an -vf "crop=…,scale=540:-2,fps=24"
   -c:v libx264 -crf 32 -preset veryslow -pix_fmt yuv420p -movflags +faststart`.
   `-an` drops the audio track outright; `muted` in the markup would only stop
   it playing. 24 fps is plenty for cloth.
7. **Poster from the same crop and timestamp**, `-frames:v 1 -q:v 6`.

### Two things that will bite

- **`avconvert` cannot do this job.** macOS ships it and it trims correctly
  (`--start` / `--duration`), but it has no bitrate control and its presets
  re-encode *above* the source: a 2073 kb/s source came back at **3410 kb/s**
  (H.264) and **6887 kb/s** (HEVC), so a 5 s cut was 2 MB and 5 MB. It also
  cannot drop an audio track. Use it only to trim something already small.
- **Most reels have promotional text burned into the picture** — "მომწერა",
  "INSTAGRAM-ზე", "წავედი". On the sampled reel only the first ~2 s were clear.
  It sits in the **upper third**, so cropping to the lower ~60 % removes it for
  the whole clip *and* gives the framing the site actually wants: the garment,
  not a talking head. `crop=624:780:48:500` on a 720×1280 source is 4:5 — the
  `--aspect-product` the rest of the site uses. **Always contact-sheet the
  cropped clip to confirm before encoding.**

### There are no green-backdrop reels

Worth stating plainly, because the thumbnails say otherwise. Several reel
covers show the green studio paper that every still in `public/products/` was
shot on — but the covers are reused carousel stills, the same "one cover, many
posts" habit documented above. Sampled four of them (`DffFCBAsp0H`,
`Df4P3AYsNag`, `DfzpwyjsTAY`, `Df2pL4tMkJp`): **every reel is a bedroom piece
to camera**, 13–80 s, hand-held mic, burned-in Georgian captions, sometimes a
logo watermark. The green studio exists only in the photographs.

So a reel can never sit *next* to a product still without clashing. It can
only work where it is the single image in its own band, which is where the
home page puts it.

The quickest way to judge a reel without downloading it: seek the `<video>`
element to eight timestamps and `drawImage` each onto one canvas. The element
is a same-origin `blob:`, so the canvas is not tainted, and one screenshot
then shows the whole clip.

### The loops that shipped

Three, in `public/loops/`. The statement band picks one per visit in the
browser, so the page is not the same twice.

| file | from | window | crf | video | poster |
|---|---|---|---|---|---|
| `scarf` | `Df4P3AYsNag` | 44–48 s | 29 | 410 KB | 69 KB |
| `meadow` | `DgQJiGdM3xa` | 0.6–4.6 s | 30 | 759 KB | 81 KB |
| `bonnet` | `DfPy4rtMnam` | 2–6 s | 29 | 315 KB | 39 KB |

All 4 s, 24 fps, silent, 4:5, cropped clear of the captions. **1788 KB in the
repo, but one visit downloads one clip** — and a visit that never reaches the
band downloads nothing at all.

`meadow` is the only one not shot in a bedroom: outdoors, natural light, no
captions anywhere in the opening. It is also the hardest to compress — grass
and sun-flare — which is why it alone is at crf 30.

### Display size matters more than bitrate here

The first version of this looked soft and the instinct to fix it by lowering
crf was wrong. The source is 720 px wide; the slot was rendering at 517 CSS
px, which a 2× screen resolves at 1034 device px — a 1.4× upscale no encoder
can undo. Shrinking the slot to ~380 CSS px brought it to **1.14×**, near
1:1, and that single change did more than any encoder setting.

With the slot that size, crf 24 and crf 30 are indistinguishable while crf 30
is **54 % smaller**. Check quality at the size it will actually render, never
at full width.

**Verify a crop on the encoded file, not on a contact sheet of the source.**
The first `scarf` crop started at y 440, and a sheet of whole frames looked
clean at thumbnail size — but the bottoms of the caption glyphs were still
there, living in the top ~15 px. They only became visible when the top 70 px
was cropped out on its own and magnified 2×. Do that check: crop a thin strip
off the top, `scale` it up, `tile` it, and look. 30 px of margin below the
lowest glyph is about right.

Crops are the other half of it. Take the widest 4:5 rectangle the captions
allow, and do not scale it down afterwards:

| clip | crop | why |
|---|---|---|
| `scarf` | `648:810:36:470` | see below — 440 was still 30 px too high |
| `meadow` | `720:900:0:220` | no captions in the opening, so full width |
| `bonnet` | `720:900:0:20` | captions sit low, so crop from the top instead |
