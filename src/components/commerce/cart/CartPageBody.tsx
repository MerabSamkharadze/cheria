"use client";

import { use, useState } from "react";
import { browser } from "react-dom";
import { useCart } from "./CartProvider";
import { CartLines, EmptyCart } from "./CartLines";
import { OrderHandoff, toDraft } from "./OrderHandoff";
import { SavedList } from "./SavedList";

/**
 * Everything on `/cart` that depends on `localStorage`.
 *
 * `use(browser())` keeps this subtree out of the prerender entirely and the
 * page's Suspense fallback becomes its initial HTML. Without it the shell
 * would ship the empty state — „კალათაში ჯერ არაფერია" — and correct itself
 * on hydration, which is a visible lie for everyone who has a cart. The
 * header badge does not need this: a badge that appears is additive, an empty
 * state that is replaced is not.
 *
 * Everything worth indexing — the heading and how ordering works — stays in
 * the page above this boundary, because a crawler sees the fallback.
 */
export function CartPageBody() {
  use(browser("The order list is stored in localStorage and exists only in the browser."));
  const { lines, count, clear } = useCart();
  const [note, setNote] = useState("");

  if (!lines.length) {
    return (
      <>
        <EmptyCart />
        <SavedList />
      </>
    );
  }

  return (
    <>
      <div className="border-rule-soft flex items-baseline justify-between border-b pb-3">
        <h2 className="text-bark-45 font-display text-[11.5px] tracking-[0.15em]">ᲨᲔᲙᲕᲔᲗᲐ</h2>
        <p className="text-bark-45 text-[13px] tabular-nums">{count} ნივთი</p>
      </div>

      <div className="mt-4">
        <CartLines lines={lines} variant="page" />
      </div>

      <div className="border-rule bg-linen mt-7 border p-[clamp(16px,2.5vw,24px)]">
        <label htmlFor="order-note" className="block text-[14px] font-medium">
          შენიშვნა
        </label>
        <textarea
          id="order-note"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          rows={3}
          maxLength={500}
          placeholder="სხვა ფერი? სხვა ვადა? რაც გაინტერესებთ, აქვე დაწერეთ."
          className="border-rule bg-paper placeholder:text-bark-45 focus-visible:outline-marigold mt-2.5 w-full resize-none border p-3 text-[14.5px] leading-relaxed focus-visible:outline-2 focus-visible:-outline-offset-2"
        />
        <OrderHandoff draft={toDraft(lines, note)} showMessage className="mt-4" />
      </div>

      <button
        type="button"
        onClick={clear}
        className="text-bark-45 hover:text-wine hover-rule focus-visible:outline-marigold mt-6 w-fit cursor-pointer text-[13.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 [--rule-color:var(--color-wine)]"
      >
        კალათის გასუფთავება
      </button>

      <SavedList />
    </>
  );
}
