"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "./CartProvider";

/**
 * The header's cart trigger — the one node in the bar that knows about
 * `localStorage`.
 *
 * The count is absent from the prerendered shell and appears on hydration:
 * `useSyncExternalStore`'s server snapshot is the empty list, so there is no
 * mismatch to correct, only a badge that was not there yet. That is the
 * documented trade for client-only state that can wait until hydration — a
 * number cannot be in static HTML that is shared by every visitor.
 *
 * The badge is round, which DESIGN.md otherwise reserves for colour swatches
 * and pill filters. It is the same shape as the marigold dot the nav already
 * uses to mark a highlighted item: a count is a dot with a number in it, and
 * a square one reads as a rendering fault rather than as a badge.
 */
export function CartButton() {
  const { count, openCart } = useCart();

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={count > 0 ? `კალათა, ${count} ნივთი` : "კალათა"}
      className="hover-ink focus-visible:outline-marigold relative grid size-10 cursor-pointer place-items-center focus-visible:outline-2 [--ink-color:var(--color-sand)]"
    >
      <ShoppingBag size={19} strokeWidth={1.6} />
      {count > 0 ? (
        <span
          aria-hidden="true"
          className="bg-marigold text-bark absolute top-1 right-0.5 grid size-[17px] place-items-center rounded-full text-[10.5px] leading-none font-semibold tabular-nums"
        >
          {count}
        </span>
      ) : null}
    </button>
  );
}
