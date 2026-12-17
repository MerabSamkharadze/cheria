import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * `/cart` is one visitor's list and already carries `robots: noindex` in its
 * own metadata; disallowing it here keeps crawlers from spending the budget
 * on a page that is empty for everyone but its owner.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/cart"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
