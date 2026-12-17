import type { Category, Collection, Product } from "@/content/types";
import { SITE_DESCRIPTION, SITE_NAME, SITE_SHORT_NAME, SITE_URL } from "./site";
import { YARNS } from "./yarn";

/**
 * The site's structured data, in one place.
 *
 * Why this file exists: Georgian-language commerce results are thin, and a
 * crawler reading this catalogue has almost nothing to go on — there is no
 * price to anchor a Product on, no review, no rating (PROJECT.md open
 * questions #1 and #2, and VOICE.md's rule about claims). Structured data is
 * the one honest way left to tell a search engine *what* these pages are: a
 * brand, a catalogue, a piece, and the path between them.
 *
 * Three conventions that keep the graph joined up rather than being 47
 * unrelated snippets:
 *
 *   1. **Stable `@id`s.** The brand and the site are declared once in the
 *      root layout and referenced by `@id` everywhere else, so Google sees
 *      one organisation with eight products, not eight organisations.
 *   2. **Absolute URLs built from `SITE_URL`.** The same value `metadataBase`,
 *      `sitemap.ts` and `robots.ts` read — so a domain move is still one env
 *      var (see site.ts).
 *   3. **Georgian names in Mkhedruli, never Mtavruli.** The breadcrumb on the
 *      page is authored in capitals (DESIGN.md), but a SERP renders the
 *      structured name in whatever font the device has, and Mtavruli coverage
 *      in system fonts is exactly the gap this repo self-hosts a font to
 *      close. Capitals here would risk tofu in the one place we cannot style.
 *
 * **There is no `offers` on a Product, deliberately.** schema.org requires an
 * Offer to carry a price, the brand has never published one, and inventing a
 * number to earn a rich result is the precise failure VOICE.md exists to
 * prevent. Google calls this a **critical issue**, not a warning — tested on
 * the live PDP: *'Either "offers", "review", or "aggregateRating" should be
 * specified'* — so the piece is ineligible for a product rich result and
 * Search Console will say so on all eight product pages. That is the price of
 * not inventing a number, it is not a ranking penalty, and docs/SEO.md
 * argues it out. The day open question #1 is answered, an `offers` block
 * here and a value in `Product.price` are the whole change.
 */

const abs = (path: string) => `${SITE_URL}${path}`;

/** The brand entity. Referenced, never repeated. */
export const ORG_ID = `${SITE_URL}/#organization`;
/** The site entity. */
export const SITE_ID = `${SITE_URL}/#website`;

type Json = Record<string, unknown>;

/**
 * Emitted once, from the root layout, so the brand is found wherever a
 * crawler enters — a reel link lands on a product page far more often than on
 * the home page, which is the whole premise of this site.
 *
 * `OnlineStore` rather than plain `Organization`: it is the schema.org type
 * for a shop whose storefront is the web page, and it inherits every
 * Organization property, so nothing is traded away. The address is a locality
 * and a country and nothing more — /about says „თბილისი", and a street the
 * brand has never published is not ours to publish.
 */
export function siteGraph(): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "OnlineStore",
        "@id": ORG_ID,
        name: SITE_NAME,
        alternateName: SITE_SHORT_NAME,
        url: `${SITE_URL}/`,
        logo: abs("/icon.svg"),
        image: abs("/opengraph-image"),
        description: SITE_DESCRIPTION,
        slogan: "ჩვენი სილამაზეები",
        knowsLanguage: ["ka"],
        address: {
          "@type": "PostalAddress",
          addressLocality: "თბილისი",
          addressCountry: "GE",
        },
        areaServed: [
          { "@type": "Country", name: "საქართველო" },
          { "@type": "Place", name: "ევროპა" },
          { "@type": "Country", name: "აშშ" },
        ],
        sameAs: ["https://www.instagram.com/cheria_fotine/"],
      },
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: "ka-GE",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

/**
 * A piece.
 *
 * `material` and the lead time come straight from `details`, which is the
 * same text the PDP accordions show — structured data that disagrees with the
 * visible page is a manual action waiting to happen, so nothing here is
 * written for the crawler alone.
 */
export function productSchema(product: Product, category: Category): Json {
  const url = abs(`/product/${product.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.name,
    description: product.blurb,
    image: product.images.map((i) => abs(i.src)),
    url,
    brand: { "@id": ORG_ID },
    category: category.name,
    material: product.details.materials,
    color: product.colorways.map((y) => YARNS[y].name),
    // No `inLanguage` here, and that is not an oversight: it is a
    // CreativeWork property, and schema.org's own validator warns that it is
    // "not recognized by the schema … for an object of type Product". The
    // page's language is already declared by `<html lang="ka">` and by the
    // WebSite node. Found by validating, which is why the checklist in
    // docs/SEO.md says to.
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "დამზადება",
        value: "ხელნაკეთი, ყაისნაღით ნაქსოვი",
      },
      ...(product.leadTime
        ? [
            {
              "@type": "PropertyValue",
              name: "მზადების ვადა",
              value: product.leadTime,
            },
          ]
        : []),
    ],
  };
}

/**
 * A listing page's contents, in the order the grid shows them.
 *
 * The URL-and-name form rather than nested Products: Google's "summary page"
 * pattern, and the honest one here — the full Product lives on its own page,
 * and repeating eight of them inside a category would be eight places for the
 * same facts to drift apart.
 */
export function itemListSchema({
  path,
  name,
  description,
  items,
}: {
  path: string;
  name: string;
  description?: string;
  items: { slug: string; name: string; prefix?: string }[];
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${abs(path)}#list`,
    name,
    ...(description ? { description } : {}),
    numberOfItems: items.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: abs(`${item.prefix ?? "/product"}/${item.slug}`),
    })),
  };
}

/** Collection and category directories: the facets, not the pieces. */
export function facetListSchema(
  path: string,
  name: string,
  facets: (Category | Collection)[],
  prefix: string,
): Json {
  return itemListSchema({
    path,
    name,
    items: facets.map((f) => ({ slug: f.slug, name: f.name, prefix })),
  });
}

export type SchemaCrumb = { name: string; href?: string };

/**
 * The trail. Built by `Breadcrumb` itself rather than by each page, because a
 * page that renders the trail and forgets the markup is the normal way this
 * goes wrong.
 *
 * The last crumb carries no `item`: it is the page being viewed, and Google's
 * own examples leave it off.
 */
export function breadcrumbSchema(items: SchemaCrumb[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(item.href ? { item: abs(item.href) } : {}),
    })),
  };
}

/**
 * Questions with answers already on the page.
 *
 * Google withdrew the FAQ rich result for most sites in 2023, so this is not
 * played for a snippet — it is there because an answer engine quoting „სად
 * ვაგზავნით" needs to find the question attached to the answer, and
 * /shipping is the page where the brand's one shipping sentence lives.
 * The text is passed in from the page's own content array; nothing is retyped
 * for the crawler.
 */
export function faqSchema(path: string, qa: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${abs(path)}#faq`,
    inLanguage: "ka-GE",
    mainEntity: qa.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}
