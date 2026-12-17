import { countByCategory, countByCollection, getCategories, getCollections } from "./source";
import type { MotifId } from "./types";

/**
 * The nav model, derived from the catalogue rather than hand-listed, so the
 * header, mega-menu, drawer and footer can never disagree with each other or
 * drift from the content. Before this existed every nav label was a literal
 * in Header.tsx and all six pointed at "/".
 *
 * `/contact` and `/cart` are still deliberately absent: a primary-nav link to
 * a 404 is worse than a shorter nav. `/about` now exists and is reachable
 * from the mega-menu, the drawer, the footer and the home statement band —
 * not from PRIMARY_NAV, which is a shopping nav and already five items long.
 */
export type NavItem = {
  label: string;
  href: string;
  mega?: true;
  /** A marigold dot before the label — the badge colour, for the one item
   *  that is an invitation rather than a place. */
  highlight?: true;
};

export const PRIMARY_NAV: NavItem[] = [
  { label: "მაღაზია", href: "/shop", mega: true },
  { label: "კოლექციები", href: "/collections" },
  { label: "ბალაკლავები", href: "/shop/balaclavas" },
  { label: "ახალი", href: "/shop?sort=new", highlight: true },
  { label: "საჩუქრები", href: "/collections/gifts" },
];

export type MenuLink = { label: string; href: string; count?: number; motif?: MotifId };
export type MenuColumn = { caps?: string; links: MenuLink[] };

/**
 * Empty categories and collections are left out of every navigation surface:
 * mega-menu, drawer, footer, and the home index (page.tsx applies the same
 * test). A row that ends in "0" reads as a site that is not finished rather
 * than as a brand that has not knitted a scarf yet. The directory pages
 * (/shop, /collections) still list them, with the EmptyCategory state behind
 * each, so nothing becomes unreachable — and the first product added to one
 * brings its row back by itself.
 */
function withProducts<Id extends string, T extends { id: Id }>(
  items: T[],
  counts: Record<Id, number>,
): T[] {
  return items.filter((item) => counts[item.id] > 0);
}

/** Serialisable data only — the Header is a Server Component and hands this
 *  to the client menu as props rather than passing components across. */
export function getMenuColumns(): MenuColumn[] {
  const categoryCounts = countByCategory();
  const collectionCounts = countByCollection();
  const categories = withProducts(getCategories(), categoryCounts);
  const motifs = withProducts(getCollections("motif"), collectionCounts);

  const asCategoryLink = (c: (typeof categories)[number]): MenuLink => ({
    label: c.name,
    href: `/shop/${c.slug}`,
    count: categoryCounts[c.id],
    motif: c.motif,
  });

  return [
    {
      links: [
        { label: "ყველა ნივთი", href: "/shop" },
        { label: "ახალი", href: "/shop?sort=new" },
        // No "მარაგშია" row: everything is made to order, so /shop?avail=ready
        // was a link to an empty grid. It comes back with real stock.
        { label: "კოლექციები", href: "/collections" },
        { label: "საჩუქრები", href: "/collections/gifts" },
        { label: "ჩვენ შესახებ", href: "/about" },
      ],
    },
    { caps: "ᲙᲐᲢᲔᲒᲝᲠᲘᲔᲑᲘ", links: categories.slice(0, 4).map(asCategoryLink) },
    { caps: " ", links: categories.slice(4).map(asCategoryLink) },
    {
      caps: "ᲛᲝᲢᲘᲕᲔᲑᲘ",
      links: motifs.slice(0, 6).map((m) => ({
        label: m.name,
        href: `/collections/${m.slug}`,
        count: collectionCounts[m.id],
        motif: m.motif,
      })),
    },
  ];
}

/** The drawer and the footer need the whole taxonomy, not a trimmed menu —
 *  minus the empty rows, as above. */
export function getFullTaxonomy() {
  const categoryCounts = countByCategory();
  const collectionCounts = countByCollection();
  return {
    categories: withProducts(getCategories(), categoryCounts).map((c) => ({
      label: c.name,
      href: `/shop/${c.slug}`,
      count: categoryCounts[c.id],
      motif: c.motif,
    })),
    collections: withProducts(getCollections(), collectionCounts).map((c) => ({
      label: c.name,
      href: `/collections/${c.slug}`,
      count: collectionCounts[c.id],
      motif: c.motif,
    })),
  };
}
