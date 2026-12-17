import { Motif } from "@/components/texture/Motif";
import { ProductGrid } from "@/components/commerce/ProductGrid";
import { AVAILABILITY_COPY } from "@/components/commerce/AvailabilityDot";
import { YARNS } from "@/lib/yarn";
import { CATEGORIES } from "@/content/data/categories";
import { COLLECTIONS } from "@/content/data/collections";
import {
  applyProductQuery,
  DEFAULT_QUERY,
  facetCounts,
  parseProductQuery,
  type ProductQuery,
} from "@/content/query";
import type { Availability, Product } from "@/content/types";
import { FilterControls, type Facet, type FacetKey } from "./FilterControls";

/** Filters over three products are theatre, and the bar costs vertical space. */
export const FILTER_THRESHOLD = 5;

function buildFacets(
  keys: readonly FacetKey[],
  counts: ReturnType<typeof facetCounts>,
): Facet[] {
  const all: Record<FacetKey, Facet> = {
    avail: {
      key: "avail",
      caps: "ᲮᲔᲚᲛᲘᲡᲐᲬᲕᲓᲝᲛᲝᲑᲐ",
      kind: "check",
      options: (Object.keys(AVAILABILITY_COPY) as Availability[]).map((id) => ({
        id,
        label: AVAILABILITY_COPY[id].short,
        count: counts.avail[id] ?? 0,
      })),
    },
    color: {
      key: "color",
      caps: "ᲤᲔᲠᲘ",
      kind: "swatch",
      options: Object.values(YARNS).map((y) => ({
        id: y.id,
        label: y.name,
        hex: y.hex,
        border: y.needsBorder,
        count: counts.color[y.id] ?? 0,
      })),
    },
    motif: {
      key: "motif",
      caps: "ᲛᲝᲢᲘᲕᲘ",
      kind: "motif",
      options: Object.values(COLLECTIONS)
        .filter((c) => c.kind === "motif")
        .map((c) => ({
          id: c.id,
          label: c.name,
          motif: c.motif,
          count: counts.motif[c.id as keyof typeof counts.motif] ?? 0,
        })),
    },
    cat: {
      key: "cat",
      caps: "ᲙᲐᲢᲔᲒᲝᲠᲘᲐ",
      kind: "check",
      options: Object.values(CATEGORIES).map((c) => ({
        id: c.id,
        label: c.name,
        count: counts.cat[c.id] ?? 0,
      })),
    },
  };
  // Hide a facet nothing in this set can satisfy — and one that everything
  // satisfies equally. A group with a single live option cannot narrow
  // anything, which is exactly what ხელმისაწვდომობა is while every piece is
  // made to order. It returns on its own the day a second state exists.
  return keys
    .map((k) => all[k])
    .map((f) => ({ ...f, options: f.options.filter((o) => o.count > 0 || f.kind === "swatch") }))
    .filter((f) => f.options.filter((o) => o.count > 0).length >= 2);
}

/**
 * Reads searchParams on the SERVER and hands the parsed query down as props,
 * so no client component ever calls useSearchParams. Must be rendered inside
 * a <Suspense> boundary — it is the only thing on these pages that touches
 * request data.
 */
export async function FilteredResults({
  products,
  searchParams,
  facetKeys,
}: {
  products: Product[];
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  facetKeys: readonly FacetKey[];
}) {
  const query = parseProductQuery(await searchParams);
  const results = applyProductQuery(products, query);
  const counts = facetCounts(products, query);

  return (
    <Results
      all={products}
      results={results}
      query={query}
      facets={buildFacets(facetKeys, counts)}
    />
  );
}

/**
 * Also used directly as the Suspense fallback with DEFAULT_QUERY: synchronous,
 * deterministic and the correct content for an unfiltered visit, so the
 * prerendered HTML contains real product cards rather than a skeleton.
 */
export function Results({
  all,
  results,
  query,
  facets,
}: {
  all: Product[];
  results: Product[];
  query: ProductQuery;
  facets: Facet[];
}) {
  const showFilters = all.length >= FILTER_THRESHOLD;

  return (
    <>
      {showFilters ? (
        <FilterControls query={query} facets={facets} total={results.length} />
      ) : null}
      <div className="page-shell py-[clamp(24px,3.5vw,48px)]">
        {results.length ? (
          <ProductGrid products={results} />
        ) : (
          <div className="border-rule bg-linen border px-6 py-12 text-center">
            <Motif id="daisy" size={28} className="text-bark-45 mx-auto mb-3" />
            <p className="text-[16px] font-medium">ამ ფილტრით ვერაფერი ვიპოვეთ</p>
            <p className="text-bark-70 mt-2 text-[14.5px]">
              სცადეთ სხვა ფერი, ან გაასუფთავეთ ფილტრი და ნახეთ ყველა.
            </p>
          </div>
        )}
      </div>
    </>
  );
}

/**
 * The Suspense fallback. Synchronous and deterministic (it reads a static
 * module — no Date.now, no fetch), which is what makes it legal, and it is
 * the correct content for an unfiltered visit: the prerendered HTML ships
 * real product cards, so crawlers and LCP both get the grid.
 */
export function DefaultResults({
  products,
  facetKeys,
}: {
  products: Product[];
  facetKeys: readonly FacetKey[];
}) {
  return (
    <Results
      all={products}
      results={applyProductQuery(products, DEFAULT_QUERY)}
      query={DEFAULT_QUERY}
      facets={buildFacets(facetKeys, facetCounts(products, DEFAULT_QUERY))}
    />
  );
}
