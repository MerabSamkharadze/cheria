import { toMtavruli } from "@/lib/georgian";
import { YARNS } from "@/lib/yarn";
import { CATEGORIES } from "./data/categories";
import { COLLECTIONS } from "./data/collections";
import { PRODUCTS } from "./data/products";
import type {
  CartIndex,
  Category,
  CategoryId,
  Collection,
  CollectionId,
  MotifId,
  Product,
} from "./types";

/**
 * THE CONTENT SEAM.
 *
 * Components ask this module for data and never import `./data/*` directly.
 * Phase 3 replaces the bodies below with CMS calls without touching a single
 * component — that is the whole point, and it only holds if the rule is kept.
 *
 * `src/lib/yarn.ts` is a documented exception: it is mirrored by the
 * `--color-yarn-*` tokens in globals.css and referenced by path in DESIGN.md,
 * so it stays put and is re-exported from here instead.
 */
export { YARNS, yarnHex } from "@/lib/yarn";
export type * from "./types";

const byOrder = <T extends { order: number }>(a: T, b: T) => a.order - b.order;

/* ── categories ──────────────────────────────────────────────────────── */

export function getCategories(): Category[] {
  return Object.values(CATEGORIES).sort(byOrder);
}

export function getCategory(slug: string): Category | undefined {
  return Object.values(CATEGORIES).find((c) => c.slug === slug);
}

export function getCategoryById(id: CategoryId): Category {
  return CATEGORIES[id];
}

/* ── collections ─────────────────────────────────────────────────────── */

export function getCollections(kind?: Collection["kind"]): Collection[] {
  const all = Object.values(COLLECTIONS).sort(byOrder);
  return kind ? all.filter((c) => c.kind === kind) : all;
}

export function getCollection(slug: string): Collection | undefined {
  return Object.values(COLLECTIONS).find((c) => c.slug === slug);
}

/* ── products ────────────────────────────────────────────────────────── */

export function getProducts(): Product[] {
  return PRODUCTS;
}

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(id: CategoryId): Product[] {
  return PRODUCTS.filter((p) => p.categoryId === id);
}

/**
 * The one place the two membership mechanisms are reconciled: a motif
 * collection is derived from what each product is tagged with, a curated
 * edit is an explicit list. A CMS maps both to ordinary relations later.
 */
export function getCollectionProducts(id: CollectionId): Product[] {
  const collection = COLLECTIONS[id];
  if (collection.kind === "motif") {
    return PRODUCTS.filter((p) => p.motifIds.includes(id as MotifId));
  }
  return PRODUCTS.filter((p) => p.collectionIds.includes(id));
}

/** Same category first, then anything sharing a motif. */
export function getRelatedProducts(slug: string, limit = 4): Product[] {
  const product = getProduct(slug);
  if (!product) return PRODUCTS.slice(0, limit);
  const others = PRODUCTS.filter((p) => p.slug !== slug);
  const sameCategory = others.filter((p) => p.categoryId === product.categoryId);
  const sharedMotif = others.filter(
    (p) =>
      p.categoryId !== product.categoryId &&
      p.motifIds.some((m) => product.motifIds.includes(m)),
  );
  const rest = others.filter(
    (p) => !sameCategory.includes(p) && !sharedMotif.includes(p),
  );
  return [...sameCategory, ...sharedMotif, ...rest].slice(0, limit);
}

/**
 * Every product, keyed by slug, in the shape the order list needs — see
 * `CartIndexEntry`. Built from the same `PRODUCTS` the pages read, so a cart
 * line and a product card can never disagree about a name; Phase 3's CMS
 * swaps this body with everything else in here.
 */
export function getCartIndex(): CartIndex {
  const index: CartIndex = {};
  for (const product of PRODUCTS) {
    index[product.slug] = {
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      availability: product.availability,
      leadTime: product.leadTime,
    };
  }
  return index;
}

export function countByCategory(): Record<CategoryId, number> {
  const out = {} as Record<CategoryId, number>;
  for (const id of Object.keys(CATEGORIES) as CategoryId[]) {
    out[id] = getProductsByCategory(id).length;
  }
  return out;
}

export function countByCollection(): Record<CollectionId, number> {
  const out = {} as Record<CollectionId, number>;
  for (const id of Object.keys(COLLECTIONS) as CollectionId[]) {
    out[id] = getCollectionProducts(id).length;
  }
  return out;
}

/* ── integrity, in development only ──────────────────────────────────────
   These are the authoring mistakes CONTENT.md warns about, which otherwise
   fail silently or at render time. Cheaper than Zod and checks two things a
   schema could not: that every colourway index points at a real image, and
   that hand-authored Mtavruli matches its Mkhedruli source. Deliberately not
   a runtime validator — see ARCHITECTURE.md on why schema.ts waits for a CMS.
   ────────────────────────────────────────────────────────────────────── */
if (process.env.NODE_ENV !== "production") {
  const problems: string[] = [];
  const seen = new Set<string>();

  for (const p of PRODUCTS) {
    const at = `product "${p.slug}"`;
    if (seen.has(p.slug)) problems.push(`${at}: duplicate slug`);
    seen.add(p.slug);
    if (!CATEGORIES[p.categoryId]) problems.push(`${at}: unknown categoryId "${p.categoryId}"`);
    for (const m of p.motifIds) {
      if (!COLLECTIONS[m]) problems.push(`${at}: unknown motifId "${m}"`);
    }
    for (const c of p.collectionIds) {
      const col = COLLECTIONS[c];
      if (!col) problems.push(`${at}: unknown collectionId "${c}"`);
      else if (col.kind === "motif") {
        problems.push(`${at}: "${c}" is a motif collection — tag it in motifIds, not collectionIds`);
      }
    }
    for (const y of p.colorways) {
      if (!YARNS[y]) problems.push(`${at}: unknown yarn "${y}"`);
    }
    if (p.colorShots) {
      if (p.colorShots.length !== p.colorways.length) {
        problems.push(
          `${at}: colorShots has ${p.colorShots.length} entries for ${p.colorways.length} colourways`,
        );
      }
      for (const i of p.colorShots) {
        if (i < 0 || i >= p.images.length) {
          problems.push(`${at}: colorShots index ${i} is out of range (${p.images.length} images)`);
        }
      }
    }
    if (p.price !== undefined) {
      problems.push(
        `${at}: has a price. Prices are unknown (PROJECT.md open question #1) — remove it unless it came from the brand.`,
      );
    }
    if (p.sizes?.length || p.details.sizing) {
      problems.push(
        `${at}: has sizing. Measurements are unknown (PROJECT.md open question #2) — remove them unless they came from the brand.`,
      );
    }
    if (p.rating) {
      problems.push(
        `${at}: has a rating. No review has ever been collected — remove it unless it came from the brand.`,
      );
    }
  }

  for (const f of [...Object.values(CATEGORIES), ...Object.values(COLLECTIONS)]) {
    if (f.nameCaps !== toMtavruli(f.name)) {
      problems.push(
        `"${f.slug}": nameCaps "${f.nameCaps}" is not the Mtavruli of "${f.name}" (expected "${toMtavruli(f.name)}")`,
      );
    }
    if (f.heroProduct && !PRODUCTS.some((p) => p.slug === f.heroProduct)) {
      problems.push(`"${f.slug}": heroProduct "${f.heroProduct}" does not exist`);
    }
  }

  if (problems.length) {
    console.error(`\n[content] ${problems.length} integrity problem(s):\n  - ${problems.join("\n  - ")}\n`);
  }
}
