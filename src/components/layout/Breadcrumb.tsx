import Link from "next/link";
import { cn } from "@/lib/cn";

export type Crumb = { label: string; href?: string };

/**
 * Mtavruli, so it must render in --font-display: FiraGO carries zero Mtavruli
 * glyphs and would fall back silently. Labels are authored literally by the
 * caller (see DESIGN.md) — never passed through a text-transform.
 */
export function Breadcrumb({ items, className }: { items: Crumb[]; className?: string }) {
  return (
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
  );
}
