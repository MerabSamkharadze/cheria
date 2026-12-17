import type { MotifId } from "@/components/texture/Motif";
import type { YarnId } from "@/lib/yarn";

export type { MotifId, YarnId };

/**
 * The eight product types the brand actually sells, from the Instagram
 * dossier's nine groups. Two of the nine are deliberately absent:
 *
 *   ამიგურუმი            — the brand's origin, but abandoned. A shop category
 *                           for a line nobody can buy is a dead end; it belongs
 *                           in the /about story.
 *   ბავშვის აქსესუარები  — the dossier itself calls it "იგივე მოდელები პატარა
 *                           ზომებში", i.e. a size that cuts across every
 *                           category. It is the `kids` collection instead.
 */
export type CategoryId =
  | "balaclavas"
  | "hats"
  | "gloves"
  | "scarves"
  | "bags"
  | "knitwear"
  | "summer"
  | "sets";

/**
 * The second axis. Every motif is a collection — the dossier's own
 * recommendation was "სახელი ქმნის კოლექციას, კოლექცია კი — განმეორებით
 * ყიდვას" — plus a few curated edits that are not motifs.
 *
 * Motif membership is DERIVED from Product.motifIds; edit membership is
 * EXPLICIT via Product.collectionIds. `getCollectionProducts` is the one
 * place those two mechanisms are reconciled.
 */
export type CollectionId = MotifId | "winter-2026" | "gifts" | "kids";

export type Availability = "ready" | "made-to-order" | "sold-out";

/** Georgian today. The i18n phase turns these into { ka, en } — and because
 *  every one of them is reached through this file, that is a contained edit. */
type Text = string;

export type ProductImage = { src: string; alt: Text };

type Facet = {
  slug: string;
  /** Mkhedruli — breadcrumbs, nav, running sentences. */
  name: Text;
  /**
   * Mtavruli, authored literally (DESIGN.md). Stored rather than derived so
   * the same capitals are not re-typed across nav, hero, footer and
   * breadcrumb — and so a typo is a failed dev assertion instead of a glyph
   * nobody notices. Always render with `font-display`: FiraGO has no
   * Mtavruli glyphs at all.
   */
  nameCaps: Text;
  /** The 2–3 line paragraph in the collection hero. */
  intro: Text;
  /**
   * The `<title>` phrasing, where it differs from `name`.
   *
   * A heading on the page is read by someone already here; a title in a
   * result is read by someone typing. Those are different words: Google's
   * Georgian suggestions for this catalogue are „ნაქსოვი ჩანთები",
   * „ხელით ნაქსოვი ქუდები", „ნაქსოვი ჟაკეტები" — the modifier is part of the
   * query and is absent from every bare facet name.
   *
   * Stored rather than derived, for the reason VOICE.md gives: `ნაქსოვი` +
   * name is a Georgian sentence built by concatenation, and it collapses on
   * the first facet whose name is not a plural noun („ნაქსოვი ზაფხული").
   * Unset means the name already is the phrase people type.
   */
  searchTitle?: Text;
  /** Knit colour for the tile. */
  yarn: YarnId;
  /** Glyph for the tile and the mega-menu row. */
  motif?: MotifId;
  /** Slug of the product whose hero shot represents this facet. */
  heroProduct?: string;
  order: number;
};

export type Category = Facet & {
  id: CategoryId;
  /**
   * RESERVED — the ARCHITECTURE.md contract has it, nothing uses it yet.
   * Sub-category routes (/shop/balaclavas/star) would make ~10 near-empty
   * pages out of 16 products. The brand's variant words (ვარსკვლავიანი,
   * მზესუმზირიანი) live on the motif axis instead: "ვარსკვლავიანი ბალაკლავა"
   * is /shop/balaclavas ∩ /collections/star. Revisit past ~12 per category.
   */
  parent?: CategoryId;
};

export type Collection = Facet & {
  id: CollectionId;
  kind: "motif" | "season" | "edit";
};

export type Product = {
  slug: string;
  name: Text;
  categoryId: CategoryId;
  motifIds: MotifId[];
  /** Editorial/seasonal membership only — motif collections derive their own. */
  collectionIds: CollectionId[];
  blurb: Text;
  /**
   * OPTIONAL and currently absent everywhere. The brand publishes no prices
   * (PROJECT.md open question #1) and inventing them is worse than silence,
   * so `<Price>` renders nothing when this is undefined. The slot stays in
   * the layout so real numbers need no redesign.
   */
  price?: number;
  compareAt?: number;
  colorways: YarnId[];
  /**
   * Which gallery image shows each colourway, by index into `images`.
   * Most entries point back at the hero because only a few pieces were
   * photographed in more than one yarn — that is deliberate, not a bug.
   */
  colorShots?: number[];
  /**
   * Unset for the same reason `price` is: the brand has never published a
   * measurement, so every centimetre here would be our estimate presented as
   * theirs. The shape stays so real sizes need no redesign — `note` is where
   * the measurement goes. A dev assertion in source.ts fails if one appears.
   */
  sizes?: { id: string; label: Text; note?: Text }[];
  images: ProductImage[];
  availability: Availability;
  leadTime?: Text;
  badge?: Text;
  /** ISO date the piece entered the catalogue — the basis for `sort=new`. */
  addedAt: string;
  /**
   * OPTIONAL and currently absent everywhere, for the third time and the same
   * reason as `price` and `sizes`: the five scores that used to sit here were
   * ours, not the brand's. DESIGN.md already called them placeholders. Star
   * ratings are the one piece of copy a shopper is entitled to read as
   * literally true, so an invented one is worse than none. A dev assertion in
   * source.ts fails if one appears.
   */
  rating?: { score: number; count: number };
  details: { materials: Text; care: Text[]; sizing?: Text; shipping: Text };
};

/**
 * The slim projection of a product that the order list needs in the browser.
 *
 * `src/lib/cart.ts` stores slugs, not copies, so something has to turn a slug
 * back into a name, a thumbnail and an availability on the client. The whole
 * index — one entry per product — is handed to `CartProvider` from the root
 * layout, which is why it is slim: it rides in the RSC payload of every page.
 * At eight products that is noise; past roughly a hundred it stops being free
 * and the drawer should fetch the lines it actually has instead.
 */
export type CartIndexEntry = {
  slug: string;
  name: Text;
  image: ProductImage;
  availability: Availability;
  leadTime?: Text;
};

export type CartIndex = Record<string, CartIndexEntry>;
