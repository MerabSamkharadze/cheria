import { createStore } from "./persist";
import { YARNS, type YarnId } from "./yarn";

/**
 * The order list.
 *
 * It holds **references, not copies**: a slug, a yarn id and a quantity. The
 * name, the photograph and the availability are looked up through the content
 * seam at render time (`getCartIndex` in `src/content/source.ts`), so a piece
 * renamed in Phase 3's CMS cannot sit in somebody's cart under its old name.
 * That is the same rule the rest of the site follows — components ask the
 * seam — and it is why `localStorage` carries 40 bytes a line instead of a
 * denormalised product.
 *
 * One line per (piece, colourway): the colourway is what Cheria has to knit,
 * so two colours of one hat are two lines, not one line of two.
 */
export type CartLine = { slug: string; yarn: YarnId; qty: number };

/** Same ceiling as the PDP stepper. Nobody hand-knits ten of anything. */
export const MAX_QTY = 9;

const EMPTY: CartLine[] = Object.freeze([]) as unknown as CartLine[];

const clampQty = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.trunc(n)));

/**
 * Stored JSON is untrusted — it may have been written by an older build or by
 * hand. Every line is checked rather than cast, and a bad line is dropped:
 * the version in the storage key covers deliberate schema changes, this
 * covers everything else. Never throws.
 */
const revive = (raw: unknown): CartLine[] => {
  if (!Array.isArray(raw)) return EMPTY;
  const lines: CartLine[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const { slug, yarn, qty } = item as Record<string, unknown>;
    if (typeof slug !== "string" || !slug) continue;
    if (typeof yarn !== "string" || !(yarn in YARNS)) continue;
    if (lines.some((line) => line.slug === slug && line.yarn === yarn)) continue;
    lines.push({
      slug,
      yarn: yarn as YarnId,
      qty: typeof qty === "number" && Number.isFinite(qty) ? clampQty(qty) : 1,
    });
  }
  return lines.length ? lines : EMPTY;
};

export const cartStore = createStore<CartLine[]>("cheria.cart.v1", EMPTY, revive);

const sameLine = (line: CartLine, slug: string, yarn: YarnId) =>
  line.slug === slug && line.yarn === yarn;

export function addToCart(slug: string, yarn: YarnId, qty = 1) {
  const lines = cartStore.get();
  const found = lines.some((line) => sameLine(line, slug, yarn));
  cartStore.set(
    found
      ? lines.map((line) =>
          sameLine(line, slug, yarn) ? { ...line, qty: clampQty(line.qty + qty) } : line,
        )
      : [...lines, { slug, yarn, qty: clampQty(qty) }],
  );
}

/** A quantity below one is a removal — the stepper's minus key is the X key. */
export function setCartQty(slug: string, yarn: YarnId, qty: number) {
  if (qty < 1) return removeFromCart(slug, yarn);
  cartStore.set(
    cartStore.get().map((line) =>
      sameLine(line, slug, yarn) ? { ...line, qty: clampQty(qty) } : line,
    ),
  );
}

export function removeFromCart(slug: string, yarn: YarnId) {
  const lines = cartStore.get();
  const next = lines.filter((line) => !sameLine(line, slug, yarn));
  cartStore.set(next.length ? next : EMPTY);
}

export function clearCart() {
  cartStore.set(EMPTY);
}

/** Pieces, not lines: two of one hat reads as two in the header. */
export const countCart = (lines: CartLine[]) =>
  lines.reduce((total, line) => total + line.qty, 0);
