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
    <footer className="bg-bark text-sand/85">
      <div className="page-shell pt-[clamp(40px,5vw,72px)]">
        <div className="border-bark-70/40 flex flex-wrap items-center justify-between gap-5 border-b pb-8">
          <p className="text-sand max-w-[34ch] text-[clamp(18px,2.2vw,26px)] leading-snug font-extrabold tracking-[-0.01em]">
            შესაძენად მოგვწერეთ პირად შეტყობინებაში
          </p>
          <a
            href="https://www.instagram.com/cheria_fotine/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover-ink bg-moss text-sand inline-flex items-center gap-2 px-6 py-3.5 text-[14.5px] font-medium"
          >
            <InstagramGlyph size={16} />
            <span lang="en">@cheria_fotine</span> <ArrowUpRight size={16} className="nudge-ne" />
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
            <FooterLink href="/about">ჩვენ შესახებ</FooterLink>
            <FooterLink href="/shipping">მიწოდება და ვადები</FooterLink>
            <FooterLink href="/care">მოვლა და რეცხვა</FooterLink>
          </Column>

          <Column caps="ᲙᲝᲜᲢᲐᲥᲢᲘ">
            <li>
              <a
                href="https://www.instagram.com/cheria_fotine/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-rule hover:text-sand inline-flex items-center gap-1 text-[14px] transition-colors [--rule-color:var(--color-sand)]"
              >
                <span lang="en">Instagram</span> <ArrowUpRight size={13} className="nudge-ne" />
              </a>
            </li>
            <li className="text-sand/60 text-[14px]">თბილისი, საქართველო</li>
          </Column>
        </div>

        <div className="border-bark-70/40 text-sand/55 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t pt-6 pb-[clamp(28px,3.4vw,44px)] text-[12.5px]">
          <p>© {COPYRIGHT_YEAR} ჩერია ფოტინე · დამზადებულია საქართველოში</p>
          {/* PROJECT.md forbids presenting prototype content as the brand's own.
            The sizes half of this line went with the sizes themselves. */}
          <p>ფოტოები ინსტაგრამიდანაა</p>
        </div>
      </div>
    </footer>
  );
}

/**
 * Instagram's glyph, drawn on lucide's grid.
 *
 * Not an import: lucide 1.x carries no brand icons at all — the whole set was
 * dropped upstream, so `instagram` has nothing to import from. This is lucide's
 * own retired geometry, kept at viewBox 24 / stroke 2 / round so the mark sits
 * at exactly the weight of the ArrowUpRight beside it.
 *
 * Inline SVG rather than lucide's `<Icon iconNode>` escape hatch, which is
 * `"use client"` — the footer is in the root layout and has no reason to ship
 * JS on every page for a static shape. Same call as BrandMark.tsx.
 */
function InstagramGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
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
      <Link
        href={href}
        className="hover-rule hover:text-sand text-[14px] transition-colors [--rule-color:var(--color-sand)]"
      >
        {children}
      </Link>
    </li>
  );
}
