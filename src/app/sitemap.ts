import type { MetadataRoute } from "next";
import {
  countByCategory,
  countByCollection,
  getCategories,
  getCollectionProducts,
  getCollections,
  getProduct,
  getProducts,
} from "@/content/source";
import { SITE_URL } from "@/lib/site";

/**
 * Every indexable route, built from the catalogue rather than typed out, so
 * adding a product or a collection cannot leave the sitemap behind.
 *
 * Two deliberate omissions:
 *
 *   `/cart` — a visitor's own list; `robots.ts` disallows it too.
 *   **Empty categories and collections.** DESIGN.md already keeps a facet
 *   with no products out of the mega-menu, the drawer, the footer and the
 *   home index, on the grounds that a row ending in "0" reads as unfinished.
 *   The same argument applies harder to a search result: a page whose whole
 *   content is an empty state is thin content, and submitting it invites
 *   exactly the indexing nobody wants. They come back the moment they have
 *   a product.
 *
 * `lastModified` is only ever a real date — `addedAt` from the data, never
 * `new Date()`, which would both lie and break the build under Cache
 * Components (ARCHITECTURE.md gotcha 8).
 *
 * **Every entry that has photographs declares them.** This is a brand whose
 * reach is pictures — 1.67M reel views against 6,293 followers — and Google
 * Images is the one surface where a crawler can find a crochet balaclava
 * without first ranking the page it sits on. The `images` key emits the
 * `image:image` namespace; the alt text that sells them is on the `<img>`
 * itself, which is why VOICE.md calls `alt` copy.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const products = getProducts();
  const categoryCounts = countByCategory();
  const collectionCounts = countByCollection();

  const newest = (slugs: string[]) => {
    const dates = products.filter((p) => slugs.includes(p.slug)).map((p) => p.addedAt);
    return dates.length ? new Date(dates.sort().at(-1)!) : undefined;
  };

  /** A facet is represented by its hero piece's first shot, where it has
   *  one — the same photograph the hero band already renders. Facets without
   *  a `heroProduct` declare nothing rather than borrowing someone's. */
  const facetImage = (slug?: string) => {
    const shot = slug ? getProduct(slug)?.images[0] : undefined;
    return shot ? [`${SITE_URL}${shot.src}`] : undefined;
  };

  const catalogueUpdated = newest(products.map((p) => p.slug));

  const entries: MetadataRoute.Sitemap = [
    // The root is the one entry whose path is a slash of its own.
    { url: `${SITE_URL}/`, lastModified: catalogueUpdated },
    { url: `${SITE_URL}/shop`, lastModified: catalogueUpdated },
    { url: `${SITE_URL}/collections`, lastModified: catalogueUpdated },
    { url: `${SITE_URL}/about` },
    { url: `${SITE_URL}/shipping` },
    { url: `${SITE_URL}/care` },
  ];

  for (const category of getCategories()) {
    if (!categoryCounts[category.id]) continue;
    entries.push({
      url: `${SITE_URL}/shop/${category.slug}`,
      lastModified: newest(
        products.filter((p) => p.categoryId === category.id).map((p) => p.slug),
      ),
      images: facetImage(category.heroProduct),
    });
  }

  for (const collection of getCollections()) {
    if (!collectionCounts[collection.id]) continue;
    entries.push({
      url: `${SITE_URL}/collections/${collection.slug}`,
      lastModified: newest(getCollectionProducts(collection.id).map((p) => p.slug)),
      images: facetImage(collection.heroProduct),
    });
  }

  for (const product of products) {
    entries.push({
      url: `${SITE_URL}/product/${product.slug}`,
      lastModified: new Date(product.addedAt),
      images: product.images.map((i) => `${SITE_URL}${i.src}`),
    });
  }

  return entries;
}
