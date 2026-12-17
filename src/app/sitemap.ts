import type { MetadataRoute } from "next";
import {
  countByCategory,
  countByCollection,
  getCategories,
  getCollectionProducts,
  getCollections,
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
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const products = getProducts();
  const categoryCounts = countByCategory();
  const collectionCounts = countByCollection();

  const newest = (slugs: string[]) => {
    const dates = products.filter((p) => slugs.includes(p.slug)).map((p) => p.addedAt);
    return dates.length ? new Date(dates.sort().at(-1)!) : undefined;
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
    });
  }

  for (const collection of getCollections()) {
    if (!collectionCounts[collection.id]) continue;
    entries.push({
      url: `${SITE_URL}/collections/${collection.slug}`,
      lastModified: newest(getCollectionProducts(collection.id).map((p) => p.slug)),
    });
  }

  for (const product of products) {
    entries.push({
      url: `${SITE_URL}/product/${product.slug}`,
      lastModified: new Date(product.addedAt),
    });
  }

  return entries;
}
