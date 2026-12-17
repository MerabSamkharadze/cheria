import { getSql } from "./db";
import type { YarnId } from "./yarn";

export const ORDER_STATUSES = ["requested", "confirmed", "shipped", "cancelled"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export type OrderRow = {
  id: string;
  created_at: string;
  status: OrderStatus;
  items: { slug: string; yarn: YarnId; qty: number }[];
  customer: { name: string; contact: string; place: string; note?: string };
};

/**
 * The admin's two queries, kept out of the page so the SQL has one home.
 *
 * No pagination yet, and a hard ceiling instead: at the rate this brand
 * sells, a hundred rows is months of work, and a page that cannot grow
 * unboundedly cannot quietly become a slow one either. Add paging when the
 * ceiling is reached rather than before.
 */
export async function listOrders(limit = 100): Promise<OrderRow[]> {
  return (await getSql()`
    select id, created_at, status, items, customer
    from orders
    order by created_at desc
    limit ${limit}
  `) as unknown as OrderRow[];
}

export async function setOrderStatus(id: string, status: OrderStatus) {
  // The column has its own CHECK constraint; this keeps a bad value from
  // reaching it with a clearer failure than Postgres would give.
  if (!ORDER_STATUSES.includes(status)) throw new Error(`unknown status: ${status}`);
  await getSql()`update orders set status = ${status} where id = ${id}`;
}
