import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFullTaxonomy } from "@/content/navigation";

/**
 * A literal, not `new Date().getFullYear()`.
 *
 * Under `cacheComponents: true` the current time is "unstable" during
 * prerender and throws `blocking-prerender-current-time` — the build fails on
 * every page, because the footer is in the root layout. The documented fixes
 * (`await io()` inside Suspense, or `"use cache"`) are heavy machinery for a
 * number that changes once a year. Bump it in January.
 */
const COPYRIGHT_YEAR = 2026;

/**
 * The site had no footer at all. This is also the second navigation surface:
 * the full taxonomy, reachable from the bottom of every page.
 *
 * A dark band, not a dark theme — `--color-bark` is the ink colour used as a
 * field, exactly as the home hero already uses it at 72%. `color-scheme` and
 * the theme-color meta stay light, so DESIGN.md's "no dark mode" decision is
 * untouched. Do not "fix" this into a theme.
 *
 * No newsletter field: there is no email plumbing until Phase 2, and a form
 * that posts nowhere would be a dead end in the one slot that converts.
 * Instagram DM is the brand's actual order channel today.
 */
export function Footer() {
  const { categories, collections } = getFullTaxonomy();

  return (
    <footer className="bg-bark text-sand/85 overflow-clip">
      <div className="page-shell pt-[clamp(40px,5vw,72px)]">
        <div className="border-bark-70/40 flex flex-wrap items-center justify-between gap-5 border-b pb-8">
          <p className="text-sand max-w-[34ch] text-[clamp(18px,2.2vw,26px)] leading-snug font-extrabold tracking-[-0.01em]">
            შესაძენად მოგვწერეთ პირად შეტყობინებაში
          </p>
          <a
            href="https://www.instagram.com/cheria_fotine/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-moss text-sand hover:bg-moss-deep inline-flex items-center gap-2 px-6 py-3.5 text-[14.5px] font-medium transition-colors"
          >
            <span lang="en">@cheria_fotine</span> <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="grid gap-x-8 gap-y-9 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <Column caps="ᲛᲐᲦᲐᲖᲘᲐ">
            {categories.map((c) => (
              <FooterLink key={c.href} href={c.href}>
                {c.label}
              </FooterLink>
            ))}
          </Column>

          <Column caps="ᲙᲝᲚᲔᲥᲪᲘᲔᲑᲘ">
            {collections.slice(0, 9).map((c) => (
              <FooterLink key={c.href} href={c.href}>
                {c.label}
              </FooterLink>
            ))}
          </Column>

          <Column caps="ᲓᲐᲮᲛᲐᲠᲔᲑᲐ">
            <FooterLink href="/shipping">მიწოდება და ვადები</FooterLink>
            <FooterLink href="/care">მოვლა და რეცხვა</FooterLink>
          </Column>

          <Column caps="ᲙᲝᲜᲢᲐᲥᲢᲘ">
            <li>
              <a
                href="https://www.instagram.com/cheria_fotine/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sand inline-flex items-center gap-1 text-[14px] transition-colors"
              >
                <span lang="en">Instagram</span> <ArrowUpRight size={13} />
              </a>
            </li>
            <li className="text-sand/60 text-[14px]">თბილისი, საქართველო</li>
          </Column>
        </div>

        <div className="border-bark-70/40 text-sand/55 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t py-6 text-[12.5px]">
          <p>© {COPYRIGHT_YEAR} ჩერია ფოტინე · დამზადებულია საქართველოში</p>
          {/* PROJECT.md forbids presenting prototype content as the brand's own.
            The sizes half of this line went with the sizes themselves. */}
          <p>ფოტოები ინსტაგრამიდანაა</p>
        </div>
      </div>

      {/*
        The reference bleeds a huge wordmark off the bottom edge. Georgian
        Mtavruli has no descenders, so `overflow: clip` alone barely reads as a
        crop — hence the translate. bark-70 on bark is tone-on-tone, which is
        DESIGN.md's prescribed substitute for a shadow.
      */}
      <p
        aria-hidden="true"
        className="font-display text-bark-70 translate-y-[16%] text-center text-[clamp(44px,13.2vw,200px)] leading-[0.8] font-extrabold tracking-[-0.015em] whitespace-nowrap [font-stretch:62.5%] select-none"
      >
        ᲩᲔᲠᲘᲐ ᲤᲝᲢᲘᲜᲔ
      </p>
    </footer>
  );
}

function Column({ caps, children }: { caps: string; children: React.ReactNode }) {
  return (
    <nav aria-label={caps}>
      <p className="font-display text-sand/50 mb-3.5 text-[11px] tracking-[0.15em]">{caps}</p>
      <ul className="flex flex-col gap-2.5">{children}</ul>
    </nav>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="hover:text-sand text-[14px] transition-colors">
        {children}
      </Link>
    </li>
  );
}
