import Link from "next/link";
import { KnitSurface } from "@/components/texture/KnitSurface";
import { Motif } from "@/components/texture/Motif";
import { cn } from "@/lib/cn";
import { YARNS } from "@/lib/yarn";
import type { Category, Collection } from "@/content/types";

/**
 * Yarn colours span near-white (ecru) to near-black, so the label colour has
 * to be decided per tile rather than assumed. WCAG relative luminance, with
 * the threshold placed where marigold still takes dark ink — white on
 * marigold is the one pairing that reliably fails.
 */
function prefersDarkInk(hex: string): boolean {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.3;
}

export function CategoryTile({
  item,
  href,
  count,
}: {
  item: Category | Collection;
  href: string;
  count: number;
}) {
  const dark = prefersDarkInk(YARNS[item.yarn].hex);

  return (
    <Link
      href={href}
      className="focus-visible:outline-marigold group block focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <KnitSurface
        yarn={item.yarn}
        gauge="chunky"
        quiet
        className={cn(
          "knit-drift relative flex aspect-[4/3] flex-col justify-between p-5",
          dark ? "text-bark" : "text-paper",
        )}
      >
        <Motif
          id={item.motif ?? "star"}
          size={34}
          className={cn("opacity-80", dark ? "text-bark/70" : "text-paper/80")}
        />
        <div>
          <p className="font-display text-[clamp(15px,2vw,20px)] leading-tight font-extrabold tracking-[0.04em]">
            {item.nameCaps}
          </p>
          <p className={cn("mt-1 text-[12.5px] tabular-nums", dark ? "text-bark/65" : "text-paper/70")}>
            {count} ნივთი
          </p>
        </div>
      </KnitSurface>
    </Link>
  );
}
