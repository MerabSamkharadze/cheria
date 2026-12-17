import type { Metadata, Viewport } from "next";
import { firago, notoGeorgian } from "./fonts";
import { CartProvider } from "@/components/commerce/cart/CartProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getCartIndex } from "@/content/source";
import "./globals.css";

/**
 * The whole point of this site, per PROJECT.md, is to be the place a person
 * lands after a reel — so the shared link has to carry its own words. Until
 * this, every page shipped the root title and there was no openGraph at all.
 *
 * `metadataBase` reads an env var rather than hardcoding a host: nobody has
 * told us the production domain, and inventing one would put a wrong absolute
 * URL into every share card. The localhost fallback keeps dev and `pnpm build`
 * warning-free; set NEXT_PUBLIC_SITE_URL at deploy and nothing else changes.
 */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const DESCRIPTION =
  "ხელით ნაქსოვი ბალაკლავები, ქუდები, ხელთათმნები და ჩანთები. ყოველი ნივთი შეკვეთით იქსოვება — თქვენს ფერში. დამზადებულია საქართველოში.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Pages set a bare title; the brand name is appended here instead of being
  // retyped at seven call sites.
  title: {
    default: "ჩერია ფოტინე — ხელნაკეთი ნაქსოვი",
    template: "%s — ჩერია ფოტინე",
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "ka_GE",
    siteName: "ჩერია ფოტინე",
    title: "ჩერია ფოტინე — ხელნაკეთი ნაქსოვი",
    description: DESCRIPTION,
  },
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
      </body>
    </html>
  );
}
