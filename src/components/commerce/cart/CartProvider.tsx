"use client";

import { createContext, useContext, useMemo, useState, useSyncExternalStore } from "react";
import {
  addToCart,
  cartStore,
  clearCart,
  countCart,
  removeFromCart,
  setCartQty,
  type CartLine,
} from "@/lib/cart";
import { removeSaved, savedStore, toggleSaved } from "@/lib/saved";
import type { CartIndex, CartIndexEntry, YarnId } from "@/content/types";
import { CartDrawer } from "./CartDrawer";

/** A stored line with its product resolved through the content seam. */
export type ResolvedLine = CartLine & { entry: CartIndexEntry };

type CartApi = {
  lines: ResolvedLine[];
  /** Pieces, not lines — the number on the header badge. */
  count: number;
  /** Adds and opens the drawer: that is the confirmation. */
  add: (slug: string, yarn: YarnId, qty?: number) => void;
  setQty: (slug: string, yarn: YarnId, qty: number) => void;
  remove: (slug: string, yarn: YarnId) => void;
  clear: () => void;
  openCart: () => void;
  saved: CartIndexEntry[];
  toggleSave: (slug: string) => void;
  unsave: (slug: string) => void;
  isSaved: (slug: string) => boolean;
};

const CartContext = createContext<CartApi | null>(null);

export function useCart(): CartApi {
  const api = useContext(CartContext);
  if (!api) throw new Error("useCart() must be called inside <CartProvider>");
  return api;
}

/**
 * Mounted once in the root layout, around the whole tree, so the header
 * badge, the drawer, `/cart` and every product card read one store.
 *
 * It is a Client Component wrapping Server Components: `children` arrives as
 * an already-rendered RSC payload, so the pages underneath stay server
 * components and the static shell is untouched. `index` is the slim catalogue
 * projection from the seam (`getCartIndex`) — the browser cannot read
 * `src/content/data/` and must not hold a stale copy of a product.
 *
 * The lines are read with `useSyncExternalStore`, whose server snapshot is
 * the empty list: during prerender there is no `localStorage`, so the shell
 * ships with no badge and React fills it in on hydration without a mismatch.
 * Anything that would *flash* under that rule — the `/cart` list itself —
 * uses `use(browser())` instead, see `CartPageBody`.
 */
export function CartProvider({
  index,
  children,
}: {
  index: CartIndex;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const storedLines = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.get,
    cartStore.getServer,
  );
  const savedSlugs = useSyncExternalStore(
    savedStore.subscribe,
    savedStore.get,
    savedStore.getServer,
  );

  // A slug the index does not know is a piece that left the catalogue after
  // it was saved. It is dropped from the view rather than from storage: the
  // catalogue is static today, so this can only happen across a deploy, and
  // rewriting a shopper's cart during render is the worse trade.
  const lines = useMemo(
    () =>
      storedLines.flatMap<ResolvedLine>((line) => {
        const entry = index[line.slug];
        return entry ? [{ ...line, entry }] : [];
      }),
    [storedLines, index],
  );

  const saved = useMemo(
    () => savedSlugs.flatMap((slug) => (index[slug] ? [index[slug]] : [])),
    [savedSlugs, index],
  );

  const api = useMemo<CartApi>(
    () => ({
      lines,
      count: countCart(lines),
      add: (slug, yarn, qty) => {
        addToCart(slug, yarn, qty);
        setOpen(true);
      },
      setQty: setCartQty,
      remove: removeFromCart,
      clear: clearCart,
      openCart: () => setOpen(true),
      saved,
      toggleSave: toggleSaved,
      unsave: removeSaved,
      isSaved: (slug) => savedSlugs.includes(slug),
    }),
    [lines, saved, savedSlugs],
  );

  return (
    <CartContext value={api}>
      {children}
      <CartDrawer open={open} onOpenChange={setOpen} />
    </CartContext>
  );
}
