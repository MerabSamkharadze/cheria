import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * `/cart` is one visitor's list and already carries `robots: noindex` in its
 * own metadata; disallowing it here keeps crawlers from spending the budget
 * on a page that is empty for everyone but its owner.
 *
 * `/order` and `/order/confirmed/` join it for the same reason and a sharper
 * one: a receipt is one buyer's, and `/order` without a cart behind it is an
 * empty form. Both already carry `noindex`, so this is about crawl budget,
 * not about keeping them out — a disallowed URL Google never fetches is also
 * a URL whose `noindex` Google never reads, which is why the meta tag stays.
 *
 * `/api/` is listed because `POST /api/orders` answers a crawler's GET with a
 * 405, and a sitemap-clean site that serves 405s to Googlebot reads as a
 * misconfiguration in Search Console's crawl stats.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/cart", "/order", "/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
