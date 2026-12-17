import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getFullTaxonomy, getMenuColumns, PRIMARY_NAV } from "@/content/navigation";
import { getProduct } from "@/content/source";
import { CartButton } from "@/components/commerce/cart/CartButton";
import { InstagramGlyph } from "@/components/ui/InstagramGlyph";
import { ActiveMark } from "./ActiveMark";
import { AdminLink } from "./AdminLink";
import { BrandMark, Wordmark } from "./BrandMark";
import { MegaMenu } from "./MegaMenu";
import { MobileNav } from "./MobileNav";

/** The brand's one order channel today — see PROJECT.md. */
const INSTAGRAM = "https://www.instagram.com/cheria_fotine/";

const FOCUS = "focus-visible:outline-marigold focus-visible:outline-2 focus-visible:outline-offset-2";

/**
 * Two bars, as the houseplant.com reference has them:
 *
 *   1. A moss utility strip that scrolls away with the page. It is the one
 *      place the interface uses a solid accent as a field, and it carries only
 *      what the catalogue can back — the shipping sentence VOICE.md fixes
 *      site-wide, and the hero's own "we knit everything by hand, here in
 *      Tbilisi". No offer, no countdown, no urgency: there is nothing behind
 *      them yet.
 *   2. The sticky bar on `--color-sage`, a pale moss tint between the strip
 *      and the sand page (paper was tried and read as a white band; sand
 *      disappeared into the page). Three zones at `lg`: lockup / nav / actions, on a
 *      `1fr auto 1fr` grid so the nav sits on the page's centre line rather
 *      than wherever the wordmark happens to end. Nav items fill the bar's
 *      height and the active rule lands on its bottom edge, so hover, active
 *      and the open mega-menu all draw the same line in the same place.
 *
 * Below `lg` the nav folds into MobileNav's drawer; the order CTA stays in
 * the bar at every width — as a labelled button from `md`, as a square
 * Instagram glyph under it — because that link is the whole reason the site
 * exists and a visitor from a reel should never have to open a menu to find
 * it. The cart sits to its left — an icon with a count, never a second
 * solid colour, because the DM is still the control that completes an order
 * (DESIGN.md, "Two solid button colours"). Search is still absent.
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
    <>
      {/* `z-50` keeps the strip bright while the mega-menu dims the page
          beneath it (the dim is z-40 on <body>); the strip is never under the
          sticky bar, so the two cannot fight. */}
      <div className="bg-moss text-sand relative z-50">
        {/* 11px only under 360px: that is where the shipping sentence plus its
            arrow stops fitting on one line and the strip grows a second one. */}
        <div className="page-shell flex min-h-9 items-center justify-center gap-x-8 py-1.5 text-center text-[11px] leading-snug font-medium min-[360px]:text-[12px] sm:text-[12.5px] lg:justify-between lg:text-left">
          <p className="hidden lg:block">ყველაფერს ხელით ვქსოვთ, აქვე თბილისში</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-0.5">
            <Link
              href="/shipping"
              className={`hover-rule inline-flex items-center gap-1.5 [--rule-color:var(--color-sand)] [--rule-offset:-2px] ${FOCUS}`}
            >
              ვაგზავნით საქართველოში, ევროპასა და აშშ-ში
              <ArrowRight size={13} className="nudge-e shrink-0" />
            </Link>
            {/* Nothing for all but one visitor: the fallback is null and the
                static shell ships without it. See AdminLink. */}
            <Suspense fallback={null}>
              <AdminLink />
            </Suspense>
          </div>
        </div>
      </div>

      <header className="border-rule bg-sage sticky top-0 z-50 border-b">
        <div className="page-shell flex h-(--header-h) items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            aria-label="ჩერია — მთავარი გვერდი"
            className={`flex shrink-0 items-center gap-2.5 lg:justify-self-start ${FOCUS}`}
          >
            <BrandMark className="size-7" />
            <Wordmark />
          </Link>

          <nav className="hidden h-(--header-h) items-stretch gap-7 lg:flex" aria-label="მთავარი">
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
                  className="hover-rule text-bark-70 has-data-active:text-bark focus-visible:outline-marigold relative flex h-full items-center gap-1.5 text-[14px] font-medium focus-visible:-outline-offset-2 focus-visible:outline-2 [--rule-offset:0px]"
                >
                  {item.highlight ? (
                    <span aria-hidden="true" className="bg-marigold size-[5px] rounded-full" />
                  ) : null}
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

          <div className="flex items-center gap-2 lg:justify-self-end">
            <CartButton />
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className={`hover-ink bg-moss text-sand hidden items-center gap-2 px-4 py-2.5 text-[13.5px] font-medium md:inline-flex ${FOCUS}`}
            >
              <InstagramGlyph size={15} />
              მოგვწერეთ
              <ArrowUpRight size={14} className="nudge-ne" />
            </a>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="მოგვწერეთ"
              className={`hover-ink bg-moss text-sand grid size-10 place-items-center md:hidden ${FOCUS}`}
            >
              <InstagramGlyph size={18} />
            </a>
            <MobileNav categories={categories} collections={collections} />
          </div>
        </div>
      </header>
    </>
  );
}
