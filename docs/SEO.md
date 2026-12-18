# Search — what the catalogue can be found by

Measured 2026-12-17, against the live deployment at
`https://cheria-ivory.vercel.app`.

This document exists for the same reason VOICE.md does: the keyword research
below is real data that took a session to gather and is expensive to
rediscover, and the next person to write a `<title>` should not have to guess
what Georgians type. It is the counterpart to PROJECT.md — that one says why
the site exists, this one says how anyone is supposed to find it.

## The baseline

`site:cheria-ivory.vercel.app` returned **nothing**. Not a penalty — the
deployment was a day old, had never been submitted anywhere, and no page links
to it. Everything below is about the gap between "a site exists" and "a search
engine knows what it is".

PageSpeed Insights, mobile, `/`: **Performance 100, SEO 100, Best Practices
100, Accessibility 96.** LCP 1.9 s, CLS 0, TBT 30 ms. Performance was never
the problem here and is not where the work went.

## What Georgian search actually asks

From Google's own suggestion endpoint (`hl=ka`, `gl=ge`) and the first page of
`ხელით ნაქსოვი ჩანთები`. Eight findings, each of which changed something in
the code:

1. **The modifier is part of the query.** Nobody searches „ჩანთები" for a
   crochet bag; they search **„ნაქსოვი ჩანთები"**, **„ხელით ნაქსოვი ჩანთები"**,
   **„ხელნაკეთი ნაქსოვი ჩანთები"**, **„ყაისნაღით ნაქსოვი ჩანთები"**. Every
   bare facet name on this site was therefore invisible to the query that
   wanted it. That is what `Facet.searchTitle` is for.

2. **„კროშე" is not a Georgian search term.** Typing it returns no related
   suggestions at all — Google offers კროშკა, კროშა, კროსი, i.e. it does not
   recognise the word as a query. The Georgian word people search is
   **„ყაისნაღი"** (the hook): ყაისნაღით ნაქსოვი ქუდები, ყაისნაღით ნაქსოვი
   ჩანთები, ყაისნაღით ქსოვა. VOICE.md is right that she says კროშე and the
   body copy keeps it — but it cannot be the only word a page offers, which is
   why the Product markup says „ხელნაკეთი, ყაისნაღით ნაქსოვი".

3. **„ფასი" is the first thing appended to everything.** „ბალაკლავა ფასი" is
   the top suggestion for ბალაკლავა; „ნაქსოვი ჩანთები ფასი" for ნაქსოვი
   ჩანთები. This is the same finding PROJECT.md already has from the comment
   threads — „ფასი?" is the most frequent comment — arriving a second time
   from a completely different source. It is open question #1 and it is the
   single biggest thing still missing. See "What the brand still has to
   answer" below.

4. **The competition is social, not retail.** Page one is Instagram, Facebook
   and TikTok posts, an image pack and two video carousels. The actual sites
   that rank — hama.ge, nisha.ge, gorgally.ge, knit.ge — are small craft
   marketplaces, and **every one of them publishes prices in the title or the
   snippet**: nisha.ge ranks with „ხელნაკეთი ნაქსოვი ჩანთები — ფასი 60 ₾-დან".
   There is no strong incumbent to displace. There is also no page-one result
   that is a single brand's own catalogue, which is the opening.

5. **Plurals, always.** ჩანთები not ჩანთა, ქუდები not ქუდი. The categories
   already use plurals; the collections (ვარსკვლავი, მზესუმზირა) are singular
   motif names, which is why their `searchTitle` adds the noun —
   „ვარსკვლავიანი ნაქსოვი ნივთები", using her own adjective form.

6. **Sized and age modifiers carry real volume:** ნაქსოვი ქუდები ბავშვის,
   საბავშვო ნაქსოვი ქუდები, ქალის ნაქსოვი ქუდები, ზამთრის ნაქსოვი ქუდები,
   მოდური ნაქსოვი ქუდები. The `kids` collection is named „ბავშვებს"; its
   `searchTitle` is „საბავშვო ნაქსოვი ნივთები" for exactly this reason.

7. **„ხელნაკეთი ნივთების საიტი / მაღაზია" is a query people type.** People
   look for the *kind of site* this is, not only for the product. /shop's
   title answers it.

8. **Latin transliteration is a real query form** — `naqsovi chantebi`,
   `naqsovi qudebi`, `chantebi tbilisshi` all appear as suggestions. Nothing
   in this repo targets them and nothing should: a Latin keyword block on a
   Georgian page is the kind of thing that reads as spam to a person and to a
   spam classifier. Noted so the next person does not "discover" it and add it.

### Terms with no search presence

„ნაქსოვი შარფი", „ნაქსოვი ტოპი", „ნაქსოვი კომპლექტი" and bare „ხელთათმნები"
return no suggestions at all. Those facets are not going to arrive from search
and should be judged on their job inside the site — a person browsing from a
reel — rather than on traffic they will never get.

## What is built

| Thing | Where | Note |
|---|---|---|
| `OnlineStore` + `WebSite` nodes | `src/lib/schema.ts`, emitted in `layout.tsx` | once, with stable `@id`s every other node references |
| `Product` | `/product/[slug]` | name, blurb, all photographs, colourways, material, lead time. **No `offers`** — see below |
| `ItemList` | `/`, `/shop`, `/shop/[category]`, `/collections/[slug]` | the listing in grid order, URLs and names |
| `ItemList` of facets | `/collections` | a directory lists its facets, not its pieces |
| `BreadcrumbList` | `Breadcrumb` itself | the component emits the markup for the trail it draws, so no page can render one without the other |
| `FAQPage` | `/shipping` | the three questions that page answers, built from the same array it renders |
| `rel=canonical` | every indexable route | relative, resolved by `metadataBase` |
| Keyword-led `<title>` | `Facet.searchTitle` in the data | h1 stays the short name; the title carries the modifier |
| Image sitemap | `sitemap.ts` | every product's photographs, every facet's hero shot |

### Why `Product` carries no `offers`

schema.org requires an `Offer` to carry a price. The brand has never published
one (PROJECT.md open question #1), and inventing a number to earn a rich
result is the exact failure VOICE.md exists to prevent.

**Know what this costs, because it is louder than it sounds.** Tested against
the live PDP on 2026-12-18, Google's Rich Results Test returns, verbatim:

> Either "offers", "review", or "aggregateRating" should be specified

and files it as a **critical issue**, not a warning — "Product snippets: 1
invalid item detected". Search Console will report the same on all eight
product pages once the site is verified. That is expected and it is not a
penalty: an item ineligible for a rich result is simply not shown as one, and
Google's own docs are explicit that invalid structured data does not demote a
page. The rest of the node parsed perfectly in the same test — all four
photographs, and `brand` resolved through the `@id` reference to the
OnlineStore node in the root layout, which is the proof that the `@graph`
pattern works for Googlebot and not only for the schema.org validator.

The day a price exists, an `offers` block in `productSchema` and a value in
`Product.price` turn eight errors into eight rich results, and nothing else
changes. Until then the choice is between a true page that cannot win a price
snippet and a false one that can.

Two other results from that same test, worth not re-running to find out:
**Breadcrumbs valid, Organization valid** (two non-critical notes, both
`address` fields — `streetAddress` and `postalCode` — which are optional and
which nobody has given us). The schema.org validator, which checks the
vocabulary rather than Google's rich-result rules, reports **0 errors across
all five types** once `inLanguage` was taken off `Product`: it is a
CreativeWork property and does not belong there, which is a thing only
validating finds.

### Three things deliberately left alone

- **`/admin` is not in `robots.txt`.** It is behind HTTP Basic auth in
  `proxy.ts` and carries `noindex`; a public robots.txt naming the admin path
  advertises it to everyone who reads robots.txt, and buys nothing a 401 does
  not already buy.
- **The soft 404 stays.** ARCHITECTURE.md gotcha 11: `notFound()` answers 200
  with a `noindex` meta, because the prerendered shell is sent before the slug
  check runs. Search Console may report these as "soft 404". The fix would be
  a slug check in `proxy.ts`, which would put a function in front of all 47
  prerendered pages to change a status code on URLs nobody links to. The
  `noindex` already keeps them out of the index; that is the part that matters.
- **No `hreflang`, because there is no second language yet.** When the `[locale]`
  routing in the roadmap lands, every page needs `alternates.languages` with
  `ka`, `en` and `x-default`, and `sitemap.ts` needs the same per entry —
  `node_modules/next/dist/docs/app/api-reference/file-conventions/metadata/sitemap.md`
  documents the shape. The diaspora is a real audience: PROJECT.md records
  commenters asking about shipping to Germany, and /shipping promises Europe
  and the US.

## The move to cheria.ge — done 2026-12-18

`cheria.com` has been registered since 2002 and is parked on Afternic, i.e.
for sale at a reseller's price. **`cheria.ge` was free** and is now the
production domain, registered through domenebi.ge (50 ₾ the first year, 25 ₾
after) and delegated to Vercel's nameservers.

The site was built for this move — `NEXT_PUBLIC_SITE_URL` in `src/lib/site.ts`
is the only place the host appears, and `metadataBase`, `sitemap.ts`,
`robots.ts` and `schema.ts` all read it. What actually happened, in order,
because the order is the whole trick:

1. **`vercel domains add cheria.ge cheria` first, before touching the
   registrar.** Adding the domain is what creates the zone at Vercel, with the
   apex and wildcard ALIAS records already pointing at the project. Flipping
   the nameservers first would have pointed the domain at an empty zone.
2. Nameservers at domenebi.ge → `ns1.vercel-dns.com`, `ns2.vercel-dns.com`.
3. `www.cheria.ge` added as a **308 to the apex**. Vercel's dialog defaults to
   the opposite — a checkbox called "Redirect apex domains to www
   (recommended)", pre-ticked — and taking that default would have made every
   canonical on the site point at a host that redirects somewhere else.
   The apex is canonical here; untick it.
4. `NEXT_PUBLIC_SITE_URL` → `https://cheria.ge`, then a redeploy, because
   `NEXT_PUBLIC_*` is inlined at build time: changing it in the dashboard
   changes nothing until something rebuilds. Verified by starting a production
   build with a different value in the environment and watching it still emit
   `localhost:3000`.
5. Search Console **Domain property**, verified by the TXT record — which
   lives in Vercel's DNS now, not the registrar's, so `vercel dns add` put it
   there. Then the sitemap, then an indexing request for `/` and `/shop`.

Because it went in this order, Google never learned the vercel.app host: there
is no migration to undo, no 301 chain and no Change of Address request. The
old host still answers, and its canonical now points at `cheria.ge`, so a link
pasted somewhere during the build consolidates instead of competing.

### Four things that cost time, so they are written down

- **The registrar sets parking nameservers on a new domain whether you asked
  or not.** The paid "domain redirect" add-on was deliberately not bought, and
  `parking1/parking2.domenebi.ge` were set anyway. Changing them is step one
  after any `.ge` registration, not an optional tidy-up.
- **A nameserver change at `.ge` lands in two stages.** `whois.nic.ge` showed
  the new values immediately; the TLD's own zone kept publishing the old
  delegation for a while after, and then public resolvers kept *their* cached
  copy for the remainder of a 14400-second TTL. Quad9, OpenDNS and Yandex DNS
  had the new answer while Google and Cloudflare still had the old one. To
  test the site before your own resolver catches up:
  `curl --resolve cheria.ge:443:$(dig +short A cheria.ge @9.9.9.9) https://cheria.ge/`
- **Two one-time-code gates, both of which only a person can pass.** Saving
  nameservers at domenebi.ge mails a code, and revealing an environment
  variable in the Vercel dashboard mails another. The env var was changed with
  `vercel env add … --force`, which overwrites in place — `vercel env rm`
  refuses even with `--yes` and demands human approval, and removing a
  variable to re-add it leaves a window where production has no host.
- **The certificate lags the DNS.** `cheria.ge` resolved and still failed TLS
  for about three minutes while Vercel issued the certificate; `www` had one
  first. `ssl_verify_result=1` with `status=000` from curl is that state, not a
  misconfiguration.

## The favicon Google could not read — 2026-12-18

Searching „ჩერია" returns this site at the top of page one, with the right
title and the right snippet, and **a generic globe where the icon should be**.
Two things are stacked here and only one of them is a bug.

**Nothing is broken on the wire.** Checked against the live host with the
`Google Favicon` user agent: `/favicon.ico` 200 (15 KB,
`image/vnd.microsoft.icon`), `/icon.svg` 200, `/apple-icon.png` 200,
`robots.txt` allows all three, the `<link rel="icon">` tags sit at byte 4829
of a 5210-byte `<head>`, and `http://`, `www.` and the apex all 308 to
`https://cheria.ge`. The `.ico` carries 16, 32 **and 48px** frames, so
Google's "square, at least 8×8px, larger than 48×48px recommended" is met.

**Google simply has nothing yet.** Its own favicon store says so:

```bash
curl -s -o /dev/null -w '%{http_code}\n' \
  'https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://cheria.ge&size=64'
```

**404** for `cheria.ge`; **200**, with a real icon, for `nisha.ge`. That is
the entire visible symptom — the file has never been fetched, on a hostname
that was delegated the same day. Google documents favicon crawling as taking
"several days to several weeks", and it runs separately from the pipeline
that indexed the page, which is why the title arrived first and the icon did
not arrive at all.

**The one real defect: SVG.** Google Search's supported favicon formats are
**BMP, GIF, ICO, PNG, JPEG, PPM and TIFF** — SVG is not among them — and it
keeps *one* favicon per hostname. The head declared an `.ico` and an `.svg`
as equal `rel="icon"` candidates, which hands the choice to a crawler that
can read only one of them, and the unreadable one carries `sizes="any"`, the
attribute every browser treats as the best match. **A tab that looks right is
not evidence that Search can use the file** — this is why the symptom
survived a design review that looked at the tab strip.

So `scripts/make-icons.mjs` now writes a fourth file, **`src/app/icon.png`,
96×96** — twice Google's floor, drawn with the tab geometry because the
result row is rescaled to 16px, which is the size that geometry was tuned
for. Next emits the head in file order, so it is now:

```html
<link rel="icon" href="/favicon.ico?…" sizes="48x48" type="image/x-icon"/>
<link rel="icon" href="/icon.png?…"   sizes="96x96" type="image/png"/>
<link rel="icon" href="/icon.svg?…"   sizes="any"   type="image/svg+xml"/>
<link rel="apple-touch-icon" href="/apple-icon.png?…" sizes="180x180" type="image/png"/>
```

The first candidate a crawler meets is now a raster, two of the first three
are formats it reads, and browsers are untouched — they still prefer the
vector's `sizes="any"`.

### Three things found while measuring

- **The icon URLs carry a content hash** — `/favicon.ico?favicon.<hash>.ico`.
  It is deterministic: three clean builds of identical sources produced the
  same hash, and `touch`ing a file did not change it, so Google's "the
  favicon URL must be stable" holds across deploys. It is *not* portable —
  a production build emits a different hash than a local one from the same
  bytes — so never quote the full URL as a constant or diff it between
  environments. The bare `/favicon.ico` answers 200 either way.
- **Adding `icon.png` rewrites the other icons' hashes once.** It cost
  nothing here only because Google had fetched none of them yet. Doing it
  later would have retired a URL Google was holding.
- **`apple-touch-icon` is an accepted `rel`** for this purpose, so the
  180×180 was always a third candidate. It is not a substitute for a
  declared `rel="icon"`, and it is drawn with the loose geometry, so it is
  not the icon this site wants at 16px either.

What is left is not in this repo: **URL Inspection → Request indexing for
`/`** in Search Console, so the home page is re-fetched with the new head,
and then waiting. The Instagram bio link in "What the brand still has to
answer" is the same answer here as everywhere else — Google fetches a
favicon for a site it has a reason to come back to.

## The other engines

Google is not the only place this catalogue has to be found, and the second
one is no longer really about Bing. **Bing's index is what Copilot and
ChatGPT's search read**, so a Georgian crochet brand that is absent from it is
absent from the answer an AI gives when someone asks where to buy a handmade
balaclava — which, for a brand whose problem is discovery, is the same loss
twice.

Set up 2026-12-18, both on `cheria.ge`:

- **Bing Webmaster Tools**, verified by a CNAME rather than by importing from
  Search Console. The import is one click and it is the wrong click: it asks
  for an OAuth grant over the whole Google account to save typing one DNS
  record. The record (`<token> CNAME verify.bing.com`) went into Vercel's zone
  with `vercel dns add`, the same place the Google TXT lives.
- **The sitemap**, submitted there too. Bing says reports take up to 48 hours.

### IndexNow

`scripts/indexnow.mjs` + the key at `public/<key>.txt`, run with
`pnpm indexnow`. It pushes every URL in the live sitemap to Bing, Yandex,
Seznam and Naver at once; Google does not take part, so Search Console stays
the channel there.

It earns its place on the day a product is added. The sitemap updates the
moment the build lands, but a crawler re-reads a sitemap on its own schedule —
days, for a site with no authority yet. One request turns that into minutes.

**The key file must contain the key and nothing else, not even a newline**,
which is why it was written with `printf`. IndexNow fetches it to prove the
submitter controls the host, and when it does not match, every URL in the
request is dropped *while the API still answers 200* — a silent failure by
design. The script checks the deployed copy before submitting for exactly that
reason, and refuses rather than reporting a success nobody got.

## Verification checklist

Beyond ARCHITECTURE.md's, before calling a search change done:

1. `curl -s <url> | grep canonical` on a product, a category and the home page
   — the host must be the production one, not `localhost:3000`.
2. [Rich Results Test](https://search.google.com/test/rich-results) on a live
   product URL: Breadcrumbs and Organization **valid**, Product snippets
   carrying exactly one critical issue, the `offers` one above — and no
   second one. A new error here means something else broke.
3. `curl -s <url>/sitemap.xml | grep -c '<image:loc>'` — every photograph in
   the catalogue, not zero.
4. Search Console → Pages: no "Duplicate without user-selected canonical", no
   "Alternate page with proper canonical tag" on a route that should be
   indexed.
5. `curl -s <url> | grep -o '<link[^>]*icon[^>]*>'` — the first `rel="icon"`
   must be a format Google reads. An SVG-only head renders a correct browser
   tab and a globe in the search result.

## What the brand still has to answer

Only two of these are ours to fix, and neither is in this repo.

1. **Prices.** PROJECT.md open question #1, and the strongest signal in this
   whole document: „ფასი" is what people append to every query in this
   category, every competitor on page one publishes one, and the brand's own
   most frequent comment is the same word. It is simultaneously the biggest
   conversion fix and the biggest search fix, and it is one data edit.
2. **The link in the Instagram bio.** 1.67M reel views reach a profile whose
   only exit is a DM. A site nothing links to is a site Google has no reason
   to crawl and no reason to trust; the brand's own profile is the one link
   that costs nothing and is worth more than any other.
3. **A Google Business Profile**, if there is an address or a phone number to
   put in it. „თბილისი" is all the Organization markup claims today, because
   it is all /about claims. A verified profile is how a local brand appears in
   Maps and in the knowledge panel, and it needs facts nobody has given us.
