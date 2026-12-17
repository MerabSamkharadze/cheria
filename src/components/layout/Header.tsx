import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFullTaxonomy, getMenuColumns, PRIMARY_NAV } from "@/content/navigation";
import { getProduct } from "@/content/source";
import { ActiveMark } from "./ActiveMark";
import { BrandMark } from "./BrandMark";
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
  // Every nav destination, so each ActiveMark can tell whether it is the most
  // specific match rather than just *a* match.
  const navHrefs = PRIMARY_NAV.map((item) => item.href);
  const columns = getMenuColumns();
  const { categories, collections } = getFullTaxonomy();
  const promoProduct = getProduct("star-hat");

  return (
    <header className="border-rule bg-sand sticky top-0 z-50 border-b">
      <div className="page-shell flex h-[60px] items-center gap-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <BrandMark className="size-[26px]" />
          {/* Short form on purpose. The full "ჩერია ფოტინე" still carries the
              legal/credit slots — the footer copyright line, the metadata
              title and siteName — but the header lockup is the daisy plus one
              word. MobileNav's drawer title is the same lockup in the same
              60px bar and tracks it. */}
          <span className="text-[17px] leading-none font-bold tracking-[-0.01em]">ჩერია</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="მთავარი">
          {PRIMARY_NAV.map((item) =>
            item.mega ? (
              <MegaMenu
                key={item.href}
                label={item.label}
                href={item.href}
                hrefs={navHrefs}
                columns={columns}
                promo={
                  promoProduct
                    ? {
                        href: "/collections/winter-2026",
                        src: promoProduct.images[0].src,
                        alt: promoProduct.images[0].alt,
                        eyebrow: "ᲖᲐᲛᲗᲠᲘᲡ ᲙᲝᲚᲔᲥᲪᲘᲐ 2026",
                        title: "ვარსკვლავი და მზესუმზირა",
                        cta: "ნახეთ ყველა",
                      }
                    : undefined
                }
              />
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="hover-rule has-data-active:text-bark relative pb-[9px] text-[14.5px] has-data-active:font-medium [--rule-offset:0px]"
              >
                {item.label}
                {/* The static shell cannot know the active route, so the only
                    URL-dependent node is isolated here behind a null fallback. */}
                <Suspense fallback={null}>
                  <ActiveMark href={item.href} hrefs={navHrefs} />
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
            className="hover-ink border-bark focus-visible:outline-marigold hidden items-center gap-1.5 border px-4 py-2 text-[13.5px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 lg:inline-flex [--ink-color:var(--color-rule)]"
          >
            მოგვწერეთ <ArrowUpRight size={14} className="nudge-ne" />
          </a>
          <MobileNav categories={categories} collections={collections} />
        </div>
      </div>
    </header>
  );
}
