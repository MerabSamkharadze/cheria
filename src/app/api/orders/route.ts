import { randomUUID } from "node:crypto";
import { getSql } from "@/lib/db";
import { notifyOrder } from "@/lib/notify";
import { orderPayloadSchema } from "@/lib/order-schema";
import { getProduct } from "@/content/source";

/**
 * The order request endpoint.
 *
 * `POST` only, so Cache Components never enters into it — prerendering
 * applies to `GET` handlers, and there is deliberately no `GET` here: a list
 * of other people's orders is not something this route should be able to
 * return. Reading them is the Neon console's job until there is an admin
 * view worth the auth it would need.
 *
 * Three layers of refusal, in rising cost:
 *
 *   1. **Shape** — `orderPayloadSchema`, including the honeypot.
 *   2. **Truth** — every slug must be a product this site actually sells, in
 *      a colourway that product is actually offered in, and not one marked
 *      sold out. A body can claim anything; the catalogue decides.
 *   3. **Volume** — a flood brake, below.
 *
 * The response carries codes rather than sentences. The form turns them into
 * Georgian, which keeps the one thing that will need translating in the
 * component layer rather than here (PROJECT.md, the i18n phase).
 */

/** Orders accepted per minute, site-wide, before the brake engages. */
const FLOOD_LIMIT = 20;

const bad = (error: string, status = 400): Response =>
  Response.json({ error }, { status });

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return bad("invalid");
  }

  const parsed = orderPayloadSchema.safeParse(body);
  if (!parsed.success) return bad("invalid");
  const { items, customer } = parsed.data;

  // Layer 2: the catalogue, not the caller, decides what can be ordered.
  for (const item of items) {
    const product = getProduct(item.slug);
    if (
      !product ||
      !product.colorways.includes(item.yarn) ||
      product.availability === "sold-out"
    ) {
      return bad("unavailable", 409);
    }
  }

  const sql = getSql();

  /**
   * A flood brake, and not a rate limiter — it counts the whole site's last
   * minute rather than one caller's, because nothing here stores who the
   * caller is. A visitor's IP is personal data this catalogue has no use
   * for, and keeping one only to count it would be the first time the site
   * collected something it does not need.
   *
   * What it buys: a script cannot fill a free Postgres tier overnight. What
   * it does not buy: protection from a patient single abuser. That is Vercel
   * BotID's or a per-IP limiter's job, and belongs with the first real
   * traffic rather than before it.
   */
  const [{ recent }] = await sql`
    select count(*)::int as recent
    from orders
    where created_at > now() - interval '1 minute'
  `;
  if (recent >= FLOOD_LIMIT) return bad("busy", 429);

  const id = randomUUID();

  try {
    await sql`
      insert into orders (id, items, customer)
      values (${id}, ${JSON.stringify(items)}::jsonb, ${JSON.stringify(customer)}::jsonb)
    `;
  } catch (error) {
    console.error("[orders] insert failed", error);
    return bad("server", 500);
  }

  // The order is saved. Nothing after this line may fail the request — see
  // the contract in notify.ts.
  try {
    await notifyOrder(id, parsed.data);
  } catch (error) {
    console.error("[orders] notify failed", error);
  }

  return Response.json({ id }, { status: 201 });
}
