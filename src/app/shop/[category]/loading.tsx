import { CollectionHeroSkeleton } from "@/components/collection/CollectionHero";
import { ProductGridSkeleton } from "@/components/commerce/ProductGrid";

/**
 * This exists for client navigation between sibling categories, which
 * re-renders below the shared layout where nothing else catches the page's
 * `await params`. Every category path is prerendered and prefetched, so on a
 * direct visit this never paints.
 */
export default function Loading() {
  return (
    <main>
      <CollectionHeroSkeleton />
      <div className="page-shell py-[clamp(28px,4vw,56px)]">
        <ProductGridSkeleton />
      </div>
    </main>
  );
}
