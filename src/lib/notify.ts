import type { OrderPayload } from "./order-schema";

/**
 * THE NOTIFICATION SEAM — deliberately empty.
 *
 * An order lands in Postgres the moment `/api/orders` accepts it, but Cheria
 * does not live in a Postgres dashboard; she lives on her phone. Until the
 * brand says where a ping should go — a Telegram chat or an inbox, PROJECT.md
 * open question #4 — there is nothing honest to put here, and inventing a
 * channel would be worse than the silence.
 *
 * **That silence is why the site still leads with the DM.** The PDP's solid
 * moss button is still „მოგვწერეთ პირად შეტყობინებაში", and `/order` is
 * reachable but not promoted: an order nobody is told about is worse than a
 * message she will certainly read. Filling this function in is the same edit
 * as promoting the form.
 *
 * The plan, the three-minute setup and the message format are written out
 * in docs/NOTIFICATIONS.md. In short:
 *
 *   Telegram — one `fetch` to
 *   `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage` with
 *   `chat_id` and a text body. No SDK, no domain, no DNS; works on a free
 *   bot in a minute.
 *
 *   Email — a provider from the Vercel Marketplace (`vercel integration
 *   discover --category messaging`). Needs a verified sending domain, which
 *   is why it is not the first choice while the site is on `*.vercel.app`.
 *
 * Whatever lands here must never throw into the request path: the order is
 * already saved by the time it runs, and a failed ping must not turn a
 * stored order into a 500 for the buyer. The caller wraps it, and this
 * contract is why it returns `void` rather than a result anyone branches on.
 *
 * Until then it writes one line to the runtime log, which is a poor
 * notification channel but a real one: `vercel logs` shows it, and an order
 * that exists only in a table nobody opens is indistinguishable from an
 * order that was never placed. **The name and the contact are not in that
 * line on purpose** — a log is read by more people and kept longer than a
 * database row, and the id is enough to find the row.
 */
export async function notifyOrder(id: string, payload: OrderPayload): Promise<void> {
  console.info(`[orders] new order ${id} — ${payload.items.length} line(s)`);
}
