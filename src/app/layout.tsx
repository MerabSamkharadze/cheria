import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { firago, notoGeorgian } from "./fonts";
import { CartProvider } from "@/components/commerce/cart/CartProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getCartIndex } from "@/content/source";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteGraph } from "@/lib/schema";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

/**
 * The whole point of this site, per PROJECT.md, is to be the place a person
 * lands after a reel — so the shared link has to carry its own words. Until
 * this, every page shipped the root title and there was no openGraph at all.
 *
 * `metadataBase` comes from `src/lib/site.ts`, which `sitemap.ts` and
 * `robots.ts` read too — one host, three consumers.
 *
 * The card itself is `src/app/opengraph-image.tsx`, inherited by every route
 * that does not set its own `openGraph.images`; the product pages do set
 * theirs, so a shared piece shows the piece.
 */

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Pages set a bare title; the brand name is appended here instead of being
  // retyped at seven call sites.
  title: {
    // The home page's own title, and the only one the template does not
    // touch. It names the three things people actually type — Google's
    // Georgian suggestions are „ნაქსოვი ჩანთები", „ნაქსოვი ქუდები",
    // „ბალაკლავა ნაქსოვი" — rather than the category-neutral
    // „ხელნაკეთი ნაქსოვი", which matches no query at all. The share card
    // below keeps the shorter brand phrasing: a title is read by someone
    // searching, a card by someone who already followed a link.
    default: "ჩერია ფოტინე — ხელით ნაქსოვი ჩანთები, ქუდები, ბალაკლავები",
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "ka_GE",
    siteName: SITE_NAME,
    title: "ჩერია ფოტინე — ხელნაკეთი ნაქსოვი",
    description: SITE_DESCRIPTION,
  },
  // No `images` here on purpose: X falls back to `og:image` when
  // `twitter:image` is absent, so a single card serves both — and a
  // `twitter-image` file at the root would override the product pages' own
  // photograph, which is the opposite of what a shared piece should show.
  twitter: { card: "summary_large_image" },
};

/**
 * Moss, not sand: the first thing on every page is now the header's moss
 * utility strip, and on iOS the status bar takes this colour — a sand bar
 * sitting on a moss one reads as a seam. Still a single light theme; this is
 * a band, not a mode (DESIGN.md, "The dark footer is a section, not a theme").
 */
export const viewport: Viewport = {
  themeColor: "#566324",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ka" className={`${firago.variable} ${notoGeorgian.variable}`}>
      <body>
        {/* The provider is a Client Component wrapping Server Components:
            everything below still renders on the server and arrives here as
            an RSC payload. It sits at the root because the header badge, the
            drawer and `/cart` all have to read one store — and it is handed
            the catalogue index from the seam, because the browser cannot
            reach `src/content/data/`. */}
        <CartProvider index={getCartIndex()}>
          <Header />
          {children}
          <Footer />
        </CartProvider>
        {/* Both are no-ops off Vercel and ~1 KB on it. They are here because
            PROJECT.md opens on a measured claim — a 0.38% conversion from
            reel views — and nothing else in this repo can tell us whether
            the site moved it. Enable Web Analytics and Speed Insights in the
            project's dashboard or they stay silent. */}
        <Analytics />
        <SpeedInsights />
        {/* The brand and the site, declared once and referenced by `@id`
            from every product, listing and breadcrumb (src/lib/schema.ts).
            It sits in the root layout rather than on the home page because a
            reel link lands on a product page far more often than on `/` —
            wherever a crawler enters, the organisation is there. */}
        <JsonLd data={siteGraph()} />
      </body>
    </html>
  );
}
