# Design system

Everything here lives in `src/app/globals.css`. There is no `tailwind.config.js` —
Tailwind v4 reads tokens from `@theme`.

## Palette

One theme. No dark mode: all five references are single-theme, and the warm
paper palette collapses when inverted. `color-scheme: light` is declared and
`<meta name="theme-color">` is set in `layout.tsx` — to **moss**, the header's
utility strip, so an iOS status bar continues the strip instead of sitting on
it as a sand-coloured seam. A band, not a mode.

```
ground      --color-sand       #F4F1E6   page background
            --color-linen      #EAE4D4   product photo panel, image placeholder
            --color-paper      #FBF9F3   raised surface: dropdown, modal, drawer body
            --color-sage       #E4E3D2   the header bar and the drawer's title row — moss at
                                         ~12% over sand, the only tinted ground. Paper was
                                         tried there and read as a white band; linen as beige.
                                         8% vanished into sand, 15% went grey; 12% is the dose.

ink         --color-bark       #2B2419   body text — warm brown, never black
            --color-bark-70    #5C5240
            --color-bark-45    #938970   supporting text, placeholder
            --color-rule       #DDD5C2   hairlines
            --color-rule-soft  #E8E1CF   softer hairlines inside a card

accents     --color-moss       #566324   primary: button, active state, in-stock dot
            --color-moss-deep  #3C4718   hover
            --color-marigold   #E3A11C   secondary: badge, made-to-order dot, focus ring
            --color-wine       #7C2A3C   markdown price, error
```

### Interface colour vs. product colour — keep these apart

`--color-yarn-*` (12 values) is **product data** that happens to live in
`@theme` so Tailwind can emit swatch utilities. `src/lib/yarn.ts` is the
authoritative list; it carries the Georgian name and a `needsBorder` flag for
pale yarns that would otherwise vanish on sand.

Yarn colour never paints the interface, and interface accents are never used
to represent a product's colour. If you add a yarn, add it in **both** places.

## Typography

| Role | Face | Setting |
|---|---|---|
| Display | Noto Sans Georgian Variable | `font-stretch: 62.5%`, `font-weight: 800`, **Mtavruli** |
| Eyebrow / label | same | `87.5%`, `600`, `letter-spacing: .15em`, Mtavruli |
| UI / body | FiraGO 400/500/700 | Mkhedruli |
| Numerals | FiraGO | `font-variant-numeric: tabular-nums` |

Tokens: `--font-display`, `--font-body`. They live in a **separate `@theme inline`
block** — this is required, not stylistic. next/font injects its variables on
`<html>`; a non-inline `@theme` would emit `var(--font-body)` for the browser to
resolve against `:root`, where it does not exist.

### Georgian typography — the rules that actually matter

These were established by inspecting the font binaries directly. Do not
re-derive them from memory; they contradict common assumptions.

| Font | Mkhedruli | Mtavruli | `wght` | `wdth` |
|---|---|---|---|---|
| Noto Sans Georgian Variable | 48 | **46** | 100–900 | **62.5–100** |
| Noto Serif Georgian Variable | 48 | **46** | 100–900 | **62.5–100** |
| FiraGO (upstream) | 48 | **0** | static | — |

1. **The `wdth` axis is the whole point.** It is what gives a heavy *condensed*
   Georgian display voice — the Simply Chocolate register the user asked for —
   in Georgian and Latin from one file. Google Fonts serves it:
   `css2?family=Noto+Sans+Georgian:wdth,wght@62.5..100,400..900`.

2. **`axes: ["wdth"]` requires NO `weight` property** in the `next/font/google`
   call. next/font only accepts `axes` on a fully variable face. Adding
   `weight: [...]` fails the build with *"Axes can only be defined for variable
   fonts when the weight property is nonexistent or set to `variable`"*.
   Without `axes: ["wdth"]`, the browser clamps to width 100 and every
   `font-stretch` declaration silently does nothing.

3. **Mtavruli (U+1C90–1CBA) is authored literally in the content.** Mkhedruli is
   unicameral and Unicode defines **no uppercase mapping**, so
   `text-transform: uppercase` is unreliable — Blink and Gecko deliberately
   disable it for Georgian, WebKit applies it. Write `ᲛᲗᲐᲕᲐᲠᲘ`, never
   `text-transform` on `მთავარი`. The Mkhedruli→Mtavruli offset is `+0x0BC0`
   if you need to convert a string. `text-transform: uppercase` is for
   `:lang(en)` only. (`globals.css` used to carry a `:lang(ka) .u-caps` guard;
   `.u-caps` was never defined anywhere, so the rule neutralised a transform
   that was never applied and has been deleted.)

4. **`@fontsource/firago` ships the Latin subset only** — its `package.json`
   declares `"subsets": ["latin"]`. The files in `public/fonts/` were built from
   the upstream OFL source (`bBoxType/FiraGO`) and subset with
   `python3 -m fontTools.subset` to Georgian + Latin + `₾`, 32–33 KB per weight.
   Do not swap them for the npm package.

5. Because FiraGO has zero Mtavruli glyphs, display copy set in Mtavruli must
   use `--font-display`. Its `fallback` chain lists Noto Sans Georgian so a
   stray Mtavruli character in body copy still renders.

### Type scale

```
display-xl  clamp(44px, 7vw, 92px)   / 1.02 / -0.02em    hero
display-l   clamp(32px, 4.5vw, 56px) / 1.08 / -0.015em   section heading
display-m   clamp(24px, 3vw, 34px)   / 1.15 / -0.01em    PDP h1
body-l      18px / 1.6
body        16px / 1.65
body-s      14px / 1.55                                   card meta
label       12px / 1.4 / +0.08em
```

## Layout and form

- 12 columns, `gap: 24px`, page gutter `clamp(16px, 4vw, 48px)`, content
  `max-width: 1440px`, text measure 65ch. The gutter and max-width live in one
  place — `@utility page-shell` in `globals.css` — and every full-bleed
  section's inner wrapper uses it. Do not hand-write the values again: the
  mega-menu columns have to line up with the nav above them, and they only do
  if both sides read the same utility. (This doc said 64px until 2026-12-17;
  the code had always said 48px, and the code won.)
- Full-bleed sections (hero, story bands) escape the grid container.
- **`border-radius: 0`** on buttons and cards. The only round things are colour
  swatches, pill filters and the header's count badge — a count is a dot with
  a number in it, and a square one reads as a rendering fault (`CartButton`).
- **No `box-shadow`.** Separation comes from background tone (`--color-linen`
  panels) and hairlines (`--color-rule`).
- Product images are `--aspect-product: 4 / 5`.
- **The header is two bars.** A moss utility strip (`bg-moss text-sand`,
  ~36px, scrolls away with the page) carrying only the shipping sentence and
  the hero's own „ყველაფერს ხელით ვქსოვთ, აქვე თბილისში" — the one place a
  solid accent is used as a field above the fold. Under it the sticky bar on
  `bg-sage`, a pale moss tint that steps the strip's colour down toward the
  sand page (the mega-menu panel hanging from it stays `bg-paper`: a lighter
  sheet under a tinted shelf), `--header-h` tall (60px, 64px from `lg`),
  closed by `border-b border-rule`. At `lg` it is a `1fr auto 1fr` grid —
  lockup, nav on the page's centre line, actions — and the nav items fill the
  bar's height so the active rule, the hover rule and the mega-menu's open
  rule all land on its bottom edge, like a tab. The order CTA is solid moss
  at every width: labelled from `md`, a square Instagram glyph below it. The
  wordmark is `ᲩᲔᲠᲘᲐ` in the display face at 75% width (`Wordmark` in
  `BrandMark.tsx`), shared with the drawer title. The cart sits to the CTA's
  left at every width, as a plain icon button with a marigold count and never
  as a second solid field — the DM is still the control that completes an
  order, and two solid buttons in one corner would say otherwise.
- **Two solid button colours, and each means one thing.** Moss is the order
  channel and nothing else: the header CTA, the drawer CTA, the footer CTA
  and the PDP's „მოგვწერეთ პირად შეტყობინებაში" — every solid moss control on
  the site opens Instagram. Bark is an action inside the site: „ნახეთ ყველა"
  on the hero, the filter sheet's apply. „სიის კოპირება და მოგვწერეთ" — the
  cart drawer's and `/cart`'s one real action — is moss by the same rule: it
  opens the same DM, now carrying the list. The PDP's add-to-cart row stays
  an outline button beneath the moss one, and must not be promoted to a solid
  colour until an order can leave the site without the DM (PROJECT.md phase
  2), because a visitor should be able to tell at a glance which control
  actually buys something today. The same rule decides `/order`: its own
  submit is bark — an action inside the site — and „ან მოგვწერეთ პირად
  შეტყობინებაში" sits under it as a plain link rather than a second solid
  button, so the page has one obvious control and one escape hatch.
- **Product grids are 2 / 3 / 4 columns** (default / `md` / `xl`), never five:
  with a catalogue this size five columns left an orphan row of three.
- **Empty categories and collections stay out of navigation** — mega-menu,
  drawer, footer, home index — until they have a product. A row ending in
  "0" reads as unfinished. The directory pages still show them, with their
  empty state.

## The app icons

Four files in `src/app`, all drawn from the **daisy in `Motif.tsx`** — sand
petals, marigold centre, full-bleed moss tile. `scripts/make-icons.mjs` redraws
all of them (`pnpm icons`); the geometry and the reasoning sit at the top of
that file. Nothing imports them: Next's file conventions find them and write
the `<link>` tags.

| File | Size | Where it shows |
|---|---|---|
| `favicon.ico` | 16, 32, 48px frames | tab strip, bookmarks, older clients |
| `icon.png` | 96×96 | Google's search results — see SEO.md |
| `icon.svg` | vector | modern browsers, any size |
| `apple-icon.png` | 180×180 | iOS home screen |

- **Moss ground, not sand.** A sand tile dissolves into a light browser tab
  strip. The dark olive chip holds on light and dark Chrome alike; inverting
  the site's ink-on-paper into paper-on-ink is what buys legibility at 16px.
  On iOS it matters twice over — transparency renders there as black.
- **Two geometries, not one.** The tab files push the motif out to the edges
  (petal tips at 49 of 50) because at 16px a margin is dead canvas.
  `apple-icon.png` uses `Motif.tsx`'s own proportions at 0.88, because a
  home-screen icon is read large and wants air. `favicon.ico` and `icon.svg`
  deliberately share the tight one — a browser may pick either, and a tab
  should not change shape depending on which it picked. `icon.png` shares it
  too: Google rescales the result-row icon to 16px, which is the size the
  tight geometry was tuned for.
- **`icon.png` is there for a crawler, not for a browser.** Google Search
  reads BMP, GIF, ICO, PNG, JPEG, PPM and TIFF favicons and **not SVG**, and
  it keeps one icon per hostname — so a head offering only a vector beside an
  `.ico` asks it to choose, with one of the two unreadable. The raster is
  declared first for that reason. Browsers are unaffected: they still take
  the SVG's `sizes="any"`. docs/SEO.md has the measurement.
- **No inset, no corner radius.** iOS applies its own mask, and everything
  else here is square anyway.
- **A yarn-ball-and-hook mark was tried first and fails at 16px**: the hook
  collapses into a 1px tick and the ball reads as a plain disc. A Mtavruli `Ჩ`
  in the display face is legible but says less than the motif. Don't re-open
  either without looking at a real 16px render.
- **The header now carries the same daisy** (`layout/BrandMark.tsx`), so the
  tab, the home screen and the header are one mark rather than three symbols —
  the header kept the rejected yarn-ball until the icons had already moved on.
  It is the only one of the three drawn the right way up: moss petals and a
  marigold eye straight on the paper header, no tile, because a 28px dark chip
  next to the wordmark reads as a missing image.

## The knit texture system

The tactile layer. Nine utilities, zero JavaScript, zero image requests.

**The core trick:** the stitch geometry is an inline SVG used as a
**`mask-image`**, never as a coloured `background-image`. A mask carries alpha
only, so the colour comes from `background-color: var(--yarn)` at runtime —
**one cached tile serves all twelve colourways**, and a swatch click can repaint
a surface with no new network request.

Each surface paints exactly three composited layers:

| Layer | Role |
|---|---|
| `background-color` | flat yarn colour, from `--yarn` |
| `::before` | stitch shadow — the mask, dark, `--knit-shadow` |
| `::after` | stitch highlight — same mask, light, translated `-1.5px` so the stitch reads round |

Content inside gets `position: relative; z-index: 3` so it sits above both.

### Utilities

```
knit-surface       the base: isolation, --yarn, the two mask layers
knit-stockinette   the classic knit V — the workhorse (11×9 tile)
knit-rib           vertical columns — cuffs, brims, narrow bands (14×10)
knit-seed          alternating knit/purl, granular and quieter (12×12)

knit-fine          --knit-scale: 0.6    stitch size, not element size
knit-chunky        --knit-scale: 1.7
knit-quiet         --knit-shadow .14 / --knit-light .1 — large surfaces want less

stitch-rule        running-stitch divider: one 105° repeating gradient, no element
stitch-edge        blanket-stitch border via border-image, follows any box size
knit-drift         on hover the two layers drift 4px / 2px — transform only
```

**Why the stockinette tile looks the way it does.** It took three iterations:
a half-stitch row offset read as a diamond lattice; joined V's with aligned rows
read as a horizontal zigzag. The shipped version uses **separated, narrow, deep
V's** so the legs stay near-vertical and the columns (wales) dominate — which is
what stockinette actually looks like. If you edit the tile, check it at
`--knit-scale: 1.7` on a large surface; errors are invisible when small.

### Rules

- Only `background-color`, `opacity` and `transform` are animated, so hover and
  scroll never trigger layout or paint.
- `@media (prefers-reduced-motion: reduce)` kills the transitions and the drift.
  This is not an add-on; it is the default branch of every motion utility.
- The texture is a **section ground**, not a stand-in for photography. One knit
  band on the home page is the right dose. Product imagery stays photographic.

## The editorial / collage layer

The knit system makes the site feel like cloth. This one makes the page feel
like a printed sheet that cloth was pasted onto. Both are CSS only; together
they add about 1 KB to the stylesheet and nothing to the JavaScript.

The style has a name, which is worth writing down because the brief for it
arrived as "modern, fashionable, with elements of art": it is **editorial
art-direction** (magazine logic on a page — oversized type, asymmetric
columns, a numbered index, generous negative space) with **collage** for the
art (things visibly laid on top of other things).

Four devices, and deliberately no more:

- **`paper-grain`** — one rasterised `feTurbulence` tile, repeated, used as a
  **mask** so the grain takes its colour from `--grain-color`. Same trick and
  same payoff as the knit tiles: it works over sand, over linen and over a
  photograph without a second request. `grain-soft` / `grain-strong` set the
  strength, `grain-light` flips it for dark grounds. **It cannot share an
  element with `knit-surface`** — both own `::after`. Put it on a wrapper.
- **`pasted`** — an offset hairline behind a frame. It does the job a drop
  shadow would do in a system that bans shadows, and costs a pseudo-element
  instead of a paint. `--paste-color` so it can go light on a dark ground.
- **`tilt`** — rotation behind a capped custom property, flattened to 1° under
  640px and to 0° under `prefers-reduced-motion`. Rotated boxes are the usual
  cause of a stray horizontal scrollbar, so the cap lives in one place rather
  than at each call site.
- **The motifs as stickers.** `Motif.tsx` already holds ten crochet shapes as
  vectors. Rotated and placed loose on the page they are the "art elements"
  with no new asset at all — the brand's own geometry, not borrowed ornament.

What it does **not** do: no torn-paper edges, no halftone or duotone treatment
of the photographs, no collage of the product grid. The first two cheapen real
photography, and the third fights the side-by-side comparison the grid exists
for. The editorial framing lives in the heading blocks instead.

Measured on the home page after the change: LCP 240 ms, zero layout shift,
10.5 KB of CSS in total.

## Hover

Every control used to do the same one thing: swap a background colour over
`transition-colors`. It worked and it said nothing. The replacement is **one
gesture — an edge is drawn across the control** — on `--ease-knit`, over
`--hover-draw` (280ms), animating `transform` on a pseudo-element and nothing
else.

The axis carries the meaning, and both axes were already spoken for, so no new
vocabulary was invented:

| | utility | what moves | goes on |
|---|---|---|---|
| vertical | `hover-ink` | the hover colour **rises from the bottom edge** (`scaleY`), like `knit-drift` already moves cloth downward | solid buttons, outline buttons, icon buttons, filter/sort pills, menu rows |
| horizontal | `hover-rule` | a 2px rule **draws in from the left** (`scaleX`) — the same mark `ActiveMark` plants under the current nav item, so hover is a preview of the active state rather than a second language | nav, footer links, breadcrumb, mega-menu links, card titles, text links |
| — | `nudge-ne` / `nudge-e` | the arrow travels 2–3px along its own axis | any `ArrowUpRight` / `ArrowRight` inside a control |

Colour is a custom property at the call site, exactly like `--paste-color` and
`--grain-color`: `--ink-color` (default `--color-moss-deep`), `--rule-color`
(default `--color-moss`), `--rule-offset` (default `-3px`; nav items set `0px`
so the hover rule lands precisely where `ActiveMark` will).

Three things in there are load-bearing:

- **`isolation: isolate` on `hover-ink`.** The fill is a `z-index: -1`
  pseudo-element; without a stacking context on the control it paints behind
  the control's own background and vanishes. ARCHITECTURE.md gotcha 18.
- **`border-radius: inherit` on the fill.** Filters and swatches are the only
  radius in the system, and without this line the ink rises as a rectangle
  inside a round chip.
- **`w-fit` on a card title.** The title link is block-level, so an un-sized
  rule runs the whole grid column and reads as a divider under the card.

**Outline buttons fill with `--color-rule`, not `--color-linen`.** Linen is
barely a shade off sand, so the old `hover:bg-linen` was invisible on a
bordered button — the animation only made that more obvious. `--color-rule`
(#ddd5c2) is one palette step down and still ~10:1 against bark, which is what
lets the label keep its colour: a wipe that also flips its text has to pass
through a frame where the text matches the ground it is standing on.

Two deliberate exceptions, both because the shape is wrong for the gesture:
`ProductCard`'s save button (a `rounded-full` icon, keeps its `hover:text-wine`)
and `IndexRow` (already carries its own rule-and-colour gesture).

Reduced motion keeps the state change and drops the travel — the same branch
`knit-drift` takes. The affordance survives; only the animation goes.

## Motion

Three effects the user singled out on oakame:

1. Word-by-word reveal on the hero heading — `opacity` per `<span>`, driven by scroll progress. *Not built.*
2. Line-by-line highlight on a multi-line statement — read line dark, rest light. *Not built.*
3. **Fade + rise on section entry — built**, as the `reveal` utility in
   `globals.css`: 16px rise and a fade, on a `view()` scroll timeline over the
   first 120px of the section's entry, `@supports`-gated and off under
   `prefers-reduced-motion`.

The plan said `motion` (~18 KB) with `useScroll` + `useTransform`, because CSS
scroll-driven animations were unevenly supported. The built version is CSS
only and the dependency is **still not installed**: a browser without
`animation-timeline` skips the `@supports` block and shows the page, which is
the whole argument — the effect can never hide content, costs no JavaScript,
and follows the reader's scroll instead of a timer. Revisit `motion` only if
effects 1 or 2 are built; they need per-word state that a view timeline does
not express well.

Where it goes: every section below the fold — the facts line, the index, the
grid, the statement band, the collection directories, the results on `/shop`,
„ესეც მოგეწონებათ" on the PDP. Never on a hero or anything else that is on
screen at load, and never on a card: section-level is the dose. One constraint,
recorded as ARCHITECTURE.md gotcha 19 — the section's scroller must be the
viewport, so no `overflow: hidden` ancestors (`overflow: clip` is fine).

## Translating houseplant.com into this system

The reference leans on rounded cards and drop shadows, both of which this
design forbids. Every borrowing was re-expressed rather than copied:

| houseplant device | here |
|---|---|
| rounded tinted hero card | full-bleed `bg-linen` band, 0 radius, closed by `border-y border-rule` |
| drop-shadowed dropdown panel | `bg-paper` + `border border-rule` — `--color-paper` is *defined* as the raised-surface tone |
| page dims behind the open menu | `bg-bark/35`, no blur, **z-index below the header** so the header stays bright |
| muted pill badge | rectangular `bg-sand/90` chip — pills stay reserved for filters and swatches |
| "See why →" pill button | 0-radius `bg-moss text-sand` + `ArrowRight` |
| star rating + superscript cents | nothing: there are no prices, and the placeholder ratings have since been deleted outright — see [VOICE.md](./VOICE.md) |
| dark footer + oversized wordmark | the dark footer, yes — see below. The wordmark is **gone**; it was tried both cropped and whole, and [Rejected approaches](#rejected-approaches-and-why) says why neither stayed |
| availability counts on filters | kept — server-computed, genuinely useful |

### The footer columns are an accordion on a phone

Four `<details>`, one per column, closed under `sm` and forced open above it.
Twenty-two links is most of a phone screen and the footer is on every page;
side by side at `sm` a toggle would be noise, so the summary loses its `+` and
its pointer there. Native `<details>`, like `MobileNav`'s groups and the PDP's
rows — no state, no JavaScript, and the open column survives a navigation
because it lives in the DOM. Forcing one open takes two declarations and is
browser-specific; ARCHITECTURE.md gotcha 20 has the reason.

### The dark footer is a section, not a theme

`--color-bark` used as a *field* rather than as ink. `color-scheme: light` and
the `theme-color` meta are untouched, and there is still no dark mode — the
single-theme decision is about *themes*, not about whether a band may be dark.
The home hero already paints the same value at 72%. **Do not "fix" this into a
theme toggle.**

There is **no oversized wordmark** in the footer any more, and adding one back
is a decision, not a fix — see [Rejected approaches](#rejected-approaches-and-why).
The band now closes on the copyright rule, which carries
`pb-[clamp(28px,3.4vw,44px)]` so it ends on air rather than stopping dead under
a 12.5px line.

### Motif shadows are opt-in

`Motif.tsx` used to apply `drop-shadow-[0_1px_0_...]` unconditionally. That
reads as an embossed stitch on a knit ground and as a rendering defect at 13px
on sand in the mega-menu, so it is now `shadow={false}` by default.

## The share card

`src/app/opengraph-image.tsx`, 1200×630, inherited by every route that does
not set its own `openGraph.images` — so the product pages keep their
photograph and everything else gets this.

It is the site's own layout rather than a generic card: a sand panel
(`#f4f1e6`) carrying the header's exact lockup — the daisy at the same 1.33×
the capitals that `BrandMark` uses, `ᲩᲔᲠᲘᲐ` at wdth 75 / wght 700 — a 96×2
moss rule, and one sentence the catalogue can back („ყველაფერს ხელით ვქსოვთ,
აქვე თბილისში", the hero's own line). The photograph is a full-bleed 528×630
block beside it, not a background.

**No text sits on the photograph.** That is the whole reason for the split:
a crop that works today stops working the moment the card's photo changes,
and a share card is the one surface nobody re-checks. The type is on flat
sand and cannot be lost in a shadow.

Changing the words is a two-step edit: `src/app/og-copy.ts`, then `pnpm og`
to recut the font subsets. ARCHITECTURE.md gotcha 24 says what happens if you
forget the second step (the new letters render as nothing).

## Rejected approaches, and why

- **WebGL / Three.js fabric simulation.** ~150 KB gzip, ~16 ms a frame, invisible
  to SEO, and it still has to be disabled under reduced motion. The soft movement
  of cloth is a photography problem here, not a shader problem. Composited
  transform/opacity gets the same impression for free.
- **Third-party SVG pattern generators** (texturize.app, toolshubkit,
  smartfordesign). They emit **static** SVG/PNG with the colour baked in — that
  means 12 files for 12 yarn colours and a regeneration every time a colour is
  added. Their motifs are also generic (crosshatch, triangles); none of them
  weave a loop. Fine for a prototype, wrong for this project.
- **The oversized footer wordmark** (`ᲩᲔᲠᲘᲐ ᲤᲝᲢᲘᲜᲔ` at `clamp(44px,13.2vw,200px)`,
  `--color-bark-70` on `--color-bark`). Borrowed from houseplant.com's footer and
  removed after seeing all three settings on the page:
  - **Cropped** (`translate-y-[16%]` + the footer's `overflow-clip`, the original
    build). A Latin bleed is legible because the crop eats what is expendable —
    descenders, round overshoots. Mtavruli has neither; every letter ends flat on
    the baseline, so the crop ate the letterforms, left blunt stems, and read as a
    rendering fault rather than as a bleed. **The reasoning originally written here
    had it backwards** — "Mtavruli has no descenders, so translate it down to make
    the crop read" — and that is exactly why it looked broken.
  - **Smaller** (~8.6vw, whole). Stops spanning the shell, so it reads as one big
    centred line of text with no graphic intent. Worse than either extreme.
  - **Whole, full width** (the 13.2vw clamp, no translate). Correct, and still cut:
    legible, deliberate, and a third printing of a name the header and the
    copyright line already carry. It bought height, not meaning.

  If it is ever rebuilt, it only works at full shell width, never cropped, and
  the footer needs `overflow-clip` back. `--font-display` with
  `font-stretch: 62.5%` is non-negotiable there: **FiraGO has zero Mtavruli
  glyphs**, so the failure mode is a silent fallback or tofu.
- **shadcn/ui.** The design is deliberately specific (0 radius, no shadow, corner
  dots, celled header). Overriding shadcn's defaults is more work than writing
  ~15 primitives directly. Radix is still the right answer where accessibility is
  genuinely hard: `Dialog` (cart, mobile filters), `Accordion`, `Select`, `Popover`.

---

See also: [PROJECT.md](./PROJECT.md) for the decisions behind these choices,
[ARCHITECTURE.md](./ARCHITECTURE.md) for where the code lives.
