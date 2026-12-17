import { YARNS, type YarnId } from "./yarn";

export type OrderPiece = { slug: string; name: string; yarn: YarnId; qty: number };
export type OrderDraft = { pieces: OrderPiece[]; note?: string };
export type OrderOutcome = { message: string; copied: boolean };

/**
 * `ig.me/m/<handle>` is Instagram's own "message this account" link: it opens
 * the thread in the app on a phone and in the web inbox on a desktop. It
 * cannot carry a prefilled body — Instagram has no `?text=` — which is the
 * whole reason the list goes through the clipboard.
 */
export const ORDER_CHANNEL = "https://ig.me/m/cheria_fotine";

/**
 * The message the visitor pastes into the DM.
 *
 * Two VOICE.md rules shape it. First, **a Georgian sentence is never built by
 * concatenation** — a product name dropped into a template lands in the wrong
 * case far more often than not, so every piece is a *list row* (`name — colour
 * — 2 ცალი`), where the name stands in the nominative it is stored in and the
 * numeral leaves `ცალი` uninflected. The only thing that varies with the data
 * is the choice between two whole sentences, singular and plural.
 *
 * Second, the words are the **visitor's**, not the brand's: this is a message
 * a person sends, so it reads like one. No emoji, no „მოგვწერეთ" — that line
 * is the site's, and the visitor is already writing.
 *
 * Every row carries its product URL on the line under it, so Cheria can open
 * the exact piece instead of matching a name against the grid. The origin is
 * read from `window.location` rather than from `NEXT_PUBLIC_SITE_URL`, which
 * has no production value yet (see `layout.tsx`): the visitor is already *on*
 * the site, so their own address bar is the one host that is always right —
 * and in dev it is honestly `localhost`, where no DM is being sent anyway.
 */
const siteOrigin = () => (typeof window === "undefined" ? "" : window.location.origin);

export function composeOrderMessage(
  { pieces, note }: OrderDraft,
  origin = siteOrigin(),
): string {
  const rows = pieces.map((piece) => {
    const row = `• ${piece.name} — ${YARNS[piece.yarn].name} — ${piece.qty} ცალი`;
    return origin ? `${row}\n  ${origin}/product/${piece.slug}` : row;
  });
  const opening = pieces.length === 1 ? "ეს ნივთი მაინტერესებს:" : "ეს ნივთები მაინტერესებს:";
  const blocks = ["გამარჯობა! საიტიდან გწერთ.", `${opening}\n${rows.join("\n")}`];
  const trimmed = note?.trim();
  if (trimmed) blocks.push(trimmed);
  return blocks.join("\n\n");
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // No clipboard permission, an insecure origin, or the document lost focus
    // to the opening DM tab. The caller always renders the text as well, so
    // this is a downgrade and not a failure.
    return false;
  }
}

/**
 * THE ORDER SEAM.
 *
 * Phase 2 replaces this body with `POST /api/orders` — real storage, a
 * notification to Cheria, a confirmation to the buyer — and the components
 * calling it do not change, which is the point. `OrderDraft` is already the
 * payload that endpoint wants.
 *
 * Today the order leaves the site the only way the brand has ever taken one:
 * as a message the visitor pastes into the DM. So this writes the clipboard
 * and reports whether that worked; the caller's `<a>` opens
 * `ORDER_CHANNEL` by itself, so the tab is opened by the browser's own
 * navigation rather than by script — a `window.open()` after an `await` is
 * what pop-up blockers exist to stop.
 */
export async function submitOrder(draft: OrderDraft): Promise<OrderOutcome> {
  const message = composeOrderMessage(draft);
  return { message, copied: await copyText(message) };
}
