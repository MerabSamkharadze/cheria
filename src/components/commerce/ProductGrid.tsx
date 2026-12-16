import { cn } from "@/lib/cn";
import type { Product } from "@/content/types";
import { ProductCard } from "./ProductCard";

/**
 * The card grid, previously copy-pasted into the home page and the PDP.
 *
 * The per-cell max-width is the thin-category guard: with two or three
 * products, `auto-fill, minmax(210px, 1fr)` stretches each card to ~460px at
 * desktop width and the page reads as broken. Capping the cell keeps a
 * two-product category looking deliberate instead of empty.
 */
export function ProductGrid({
  products,
  min = 210,
  className,
}: {
  products: Product[];
  min?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-[clamp(14px,2vw,26px)] [&>*]:max-w-[340px]",
        className,
      )}
      style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))` }}
    >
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
export function ProductGridSkeleton({ count = 8, min = 210 }: { count?: number; min?: number }) {
  return (
    <div
      className="grid gap-[clamp(14px,2vw,26px)] [&>*]:max-w-[340px]"
      style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))` }}
      aria-hidden="true"
    >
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
