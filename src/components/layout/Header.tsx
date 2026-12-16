import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFullTaxonomy, getMenuColumns, PRIMARY_NAV } from "@/content/navigation";
import { getProduct } from "@/content/source";
import { ActiveMark } from "./ActiveMark";
import { MegaMenu } from "./MegaMenu";
import { MobileNav } from "./MobileNav";

/**
 * Modelled on houseplant.com: wordmark with a small drawn mark on the left,
 * plain sentence-case nav in the middle, one hairline under the whole thing.
 * No shadow, no rounded corners.
 *
 * Stays a SERVER component. The three client leaves (MegaMenu, MobileNav,
 * ActiveMark) receive plain serialisable data, never components — which is
 * what keeps the nav links themselves in the prerendered shell.
 */
export function Header() {
  const columns = getMenuColumns();
  const { categories, collections } = getFullTaxonomy();
  const promoProduct = getProduct("star-hat");

  return (
    <header className="border-rule bg-sand sticky top-0 z-50 border-b">
      <div className="page-shell flex h-[60px] items-center gap-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <svg
            viewBox="0 0 100 100"
            className="size-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
            aria-hidden="true"
          >
            <circle cx="42" cy="58" r="33" />
            <path d="M20 40c14 10 30 14 48 12M28 24c10 16 26 26 46 28" />
            <path d="M72 46l22-22M88 18l8 8" />
          </svg>
          <span className="text-[17px] leading-none font-bold tracking-[-0.01em]">
            ჩერია ფოტინე
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="მთავარი">
          {PRIMARY_NAV.map((item) =>
            item.mega ? (
              <MegaMenu
                key={item.href}
                label={item.label}
                columns={columns}
                promo={
                  promoProduct
                    ? {
                        href: "/collections/winter-2026",
                        src: promoProduct.images[0].src,
                        alt: promoProduct.images[0].alt,
                        eyebrow: "ᲖᲐᲛᲗᲠᲘᲡ ᲙᲝᲚᲔᲥᲪᲘᲐ 2026",
                        title: "ვარსკვლავი და მზესუმზირა",
                        cta: "ნახეთ",
                      }
                    : undefined
                }
              />
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-bark/60 has-data-active:text-bark relative pb-[9px] text-[14.5px] transition-colors has-data-active:font-medium"
              >
                {item.label}
                {/* The static shell cannot know the active route, so the only
                    URL-dependent node is isolated here behind a null fallback. */}
                <Suspense fallback={null}>
                  <ActiveMark href={item.href} />
                </Suspense>
              </Link>
            ),
          )}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          {/* Search and cart are deliberately absent until they exist. A bag
              icon with a hardcoded "2" badge and no cart behind it was worse
              than no icon — and the DM is the brand's actual order channel
              today, which is the gap this whole site exists to close. */}
          <a
            href="https://www.instagram.com/cheria_fotine/"
            target="_blank"
            rel="noopener noreferrer"
            className="border-bark hover:bg-linen focus-visible:outline-marigold hidden items-center gap-1.5 border px-4 py-2 text-[13.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 lg:inline-flex"
          >
            შეკვეთა DM-ით <ArrowUpRight size={14} />
          </a>
          <MobileNav categories={categories} collections={collections} />
        </div>
      </div>
    </header>
  );
}
