import { cn } from "@/lib/cn";
import type { Product } from "@/content/types";
import { ProductCard } from "./ProductCard";

/**
 * The card grid, previously copy-pasted into the home page and the PDP.
 *
 * Explicit columns rather than `auto-fill, minmax(210px, 1fr)`: with eight
 * products the auto-fill landed on five columns at desktop width, which left
 * a second row of three and an empty slot where the eye expects a card, and
 * on a phone it collapsed to a single column of oversized photos. Two, three,
 * four is what a catalogue this size reads as complete — and the fourth
 * column only arrives at `xl`, so a card is never narrower than ~300px on a
 * screen that can afford more.
 *
 * The per-cell max-width is the thin-category guard: a two-product category
 * would otherwise stretch each card to the column, and at tablet width that
 * is wider than the photographs were made for. ProductCard's `sizes` mirrors
 * these breakpoints; change both or the image optimizer serves the wrong
 * width.
 */
const COLUMNS = "grid grid-cols-2 gap-[clamp(14px,2vw,26px)] md:grid-cols-3 xl:grid-cols-4 [&>*]:max-w-[340px]";

export function ProductGrid({ products, className }: { products: Product[]; className?: string }) {
  return (
    <div className={cn(COLUMNS, className)}>
      {products.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}

/**
 * Fallback for loading.tsx. Static tone, no pulse — DESIGN.md gets separation
 * from background tone rather than motion, which also means this needs no
 * prefers-reduced-motion branch.
 */
export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className={COLUMNS} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="flex flex-col gap-3">
          <div className="bg-linen aspect-product w-full" />
          <div className="bg-linen h-3.5 w-3/4" />
          <div className="bg-linen h-3 w-1/2" />
        </div>
      ))}
    </div>
  );
}
