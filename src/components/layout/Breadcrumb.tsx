import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { cn } from "@/lib/cn";
import { breadcrumbSchema } from "@/lib/schema";

/**
 * `label` is what the page shows — Mtavruli, authored literally. `name` is
 * what the structured data carries, in Mkhedruli, because a SERP renders it
 * in the device's own font and Mtavruli is exactly the coverage gap this repo
 * self-hosts a font to close (see schema.ts). Where the label is already
 * Mkhedruli — a product name — `name` can be left off.
 */
export type Crumb = { label: string; name?: string; href?: string };

/** The two crumbs every trail starts with, so neither pair is retyped at
 *  nine call sites and neither can drift out of step with the other. */
export const HOME_CRUMB: Crumb = { label: "ᲛᲗᲐᲕᲐᲠᲘ", name: "მთავარი", href: "/" };
export const SHOP_CRUMB: Crumb = { label: "ᲛᲐᲦᲐᲖᲘᲐ", name: "მაღაზია", href: "/shop" };
export const COLLECTIONS_CRUMB: Crumb = {
  label: "ᲙᲝᲚᲔᲥᲪᲘᲔᲑᲘ",
  name: "კოლექციები",
  href: "/collections",
};

/**
 * Mtavruli, so it must render in --font-display: FiraGO carries zero Mtavruli
 * glyphs and would fall back silently. Labels are authored literally by the
 * caller (see DESIGN.md) — never passed through a text-transform.
 *
 * The component also emits the `BreadcrumbList` for the trail it draws. That
 * is deliberately not the page's job: a page that renders the trail and
 * forgets the markup is the normal way this goes wrong, and here the two
 * cannot disagree because they are built from one array. On the noindex
 * routes (`/cart`, `/order`) the markup is inert, which costs nothing.
 */
export function Breadcrumb({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <>
      <nav
        aria-label="ნავიგაცია"
        className={cn("text-bark-45 font-display text-[11.5px] tracking-[0.12em]", className)}
      >
        {items.map((item, i) => (
          <span key={`${item.label}-${i}`}>
            {i > 0 ? <span className="px-1">/</span> : null}
            {item.href ? (
              <Link href={item.href} className="hover-rule hover:text-bark transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-bark-70">{item.label}</span>
            )}
          </span>
        ))}
      </nav>
      <JsonLd
        data={breadcrumbSchema(
          items.map((item) => ({ name: item.name ?? item.label, href: item.href })),
        )}
      />
    </>
  );
}
