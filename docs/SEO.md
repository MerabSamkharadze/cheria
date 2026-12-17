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

## Moving to cheria.ge

`cheria.com` has been registered since 2002 and is parked on Afternic, i.e.
for sale at a reseller's price. **`cheria.ge` is unregistered** (checked
against `whois.nic.ge`, 2026-12-17), as is `cheriafotine.ge`.

The site was built for this move — `NEXT_PUBLIC_SITE_URL` in `src/lib/site.ts`
is the only place the host appears, and `metadataBase`, `sitemap.ts`,
`robots.ts` and `schema.ts` all read it. The order matters:

1. Register `cheria.ge` and add it to the Vercel project as the production
   domain.
2. **Set `NEXT_PUBLIC_SITE_URL` to `https://cheria.ge` and redeploy**, before
   submitting anything anywhere. Without it every canonical, every `@id` and
   every sitemap URL still names the vercel.app host — which is worse than
   the old no-op, because a canonical pointing at a different host is an
   instruction to index that host instead. **The redeploy is not optional:**
   `NEXT_PUBLIC_*` is inlined at build time, so changing the value in the
   Vercel dashboard changes nothing until something rebuilds. Verified by
   starting a production build with a different value in the environment and
   watching it still emit `localhost:3000`.
3. Verify in Search Console as a **Domain property** via the DNS TXT record
   `.ge` lets you set. That covers `www`, every subdomain and both protocols
   at once, and needs no code.
4. Submit `https://cheria.ge/sitemap.xml`.
5. Only then request indexing for `/`, `/shop` and the eight product pages.

Doing it in this order means Google never learns the vercel.app host, so there
is no migration to undo, no 301 chain and no Change of Address request.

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
