import { YARNS } from "@/lib/yarn";
import { COLLECTIONS } from "./data/collections";
import { CATEGORIES } from "./data/categories";
import type { Availability, CategoryId, MotifId, Product, YarnId } from "./types";

/**
 * Pure filter/sort logic. No React, no Next imports — so it is trivially
 * testable and the same functions produce both the results and the facet
 * counts. Keeping those on one code path is what stops a facet claiming "3"
 * next to a grid showing 2.
 *
 * There is deliberately no price filter and no price sort: the catalogue has
 * no prices (PROJECT.md open question #1), and a From/To range over invented
 * numbers would present them as a priced catalogue.
 */
export const SORTS = {
  recommended: "რეკომენდებული",
  new: "ჯერ ახალი",
  "in-stock": "ჯერ მარაგშია",
  alpha: "ანბანურად",
} as const;

export type SortId = keyof typeof SORTS;

export type ProductQuery = {
  avail: Availability[];
  color: YarnId[];
  motif: MotifId[];
  cat: CategoryId[];
  sort: SortId;
};

export const DEFAULT_QUERY: ProductQuery = {
  avail: [],
  color: [],
  motif: [],
  cat: [],
  sort: "recommended",
};

const AVAILABILITIES: Availability[] = ["ready", "made-to-order", "sold-out"];

type RawParams = Record<string, string | string[] | undefined>;

function list(raw: RawParams, key: string): string[] {
  const v = raw[key];
  const joined = Array.isArray(v) ? v.join(",") : (v ?? "");
  return joined.split(",").map((s) => s.trim()).filter(Boolean);
}

/** Unknown values are dropped rather than 404-ing: a stale shared link should
 *  still show products, just without the filter it no longer understands. */
export function parseProductQuery(raw: RawParams): ProductQuery {
  const sortRaw = Array.isArray(raw.sort) ? raw.sort[0] : raw.sort;
  return {
    avail: list(raw, "avail").filter((v): v is Availability =>
      (AVAILABILITIES as string[]).includes(v),
    ),
    color: list(raw, "color").filter((v): v is YarnId => v in YARNS),
    motif: list(raw, "motif").filter(
      (v): v is MotifId => v in COLLECTIONS && COLLECTIONS[v as MotifId]?.kind === "motif",
    ),
    cat: list(raw, "cat").filter((v): v is CategoryId => v in CATEGORIES),
    sort: sortRaw && sortRaw in SORTS ? (sortRaw as SortId) : "recommended",
  };
}

const AVAIL_RANK: Record<Availability, number> = {
  ready: 0,
  "made-to-order": 1,
  "sold-out": 2,
};

/** Mkhedruli sits in codepoint order already, but an explicit collator says so. */
const collator = new Intl.Collator("ka");

type Facet = "avail" | "color" | "motif" | "cat";

function matches(p: Product, q: ProductQuery, ignore?: Facet): boolean {
  if (ignore !== "avail" && q.avail.length && !q.avail.includes(p.availability)) return false;
  if (ignore !== "color" && q.color.length && !p.colorways.some((c) => q.color.includes(c)))
    return false;
  if (ignore !== "motif" && q.motif.length && !p.motifIds.some((m) => q.motif.includes(m)))
    return false;
  if (ignore !== "cat" && q.cat.length && !q.cat.includes(p.categoryId)) return false;
  return true;
}

export function applyProductQuery(products: Product[], q: ProductQuery): Product[] {
  const out = products.filter((p) => matches(p, q));
  switch (q.sort) {
    case "new":
      return out.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
    case "in-stock":
      return out.sort((a, b) => AVAIL_RANK[a.availability] - AVAIL_RANK[b.availability]);
    case "alpha":
      return out.sort((a, b) => collator.compare(a.name, b.name));
    default:
      return out; // curated declaration order
  }
}

/**
 * Each facet is counted with its OWN constraint lifted, so an option you can
 * still click never reads as zero — the behaviour the reference site has.
 */
export function facetCounts(products: Product[], q: ProductQuery) {
  const count = <K extends string>(facet: Facet, keyOf: (p: Product) => K[]) => {
    const out = {} as Record<K, number>;
    for (const p of products) {
      if (!matches(p, q, facet)) continue;
      for (const k of keyOf(p)) out[k] = (out[k] ?? 0) + 1;
    }
    return out;
  };

  return {
    avail: count<Availability>("avail", (p) => [p.availability]),
    color: count<YarnId>("color", (p) => p.colorways),
    motif: count<MotifId>("motif", (p) => p.motifIds),
    cat: count<CategoryId>("cat", (p) => [p.categoryId]),
  };
}

export function activeFilterCount(q: ProductQuery): number {
  return q.avail.length + q.color.length + q.motif.length + q.cat.length;
}

/** "" for the default query, so a cleared filter gives a clean shareable URL. */
export function toSearchString(q: ProductQuery): string {
  const sp = new URLSearchParams();
  if (q.avail.length) sp.set("avail", q.avail.join(","));
  if (q.color.length) sp.set("color", q.color.join(","));
  if (q.motif.length) sp.set("motif", q.motif.join(","));
  if (q.cat.length) sp.set("cat", q.cat.join(","));
  if (q.sort !== "recommended") sp.set("sort", q.sort);
  return sp.toString();
}
