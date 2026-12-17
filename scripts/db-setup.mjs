/**
 * Creates the one table this site needs. Idempotent — run it as often as
 * you like, including against a fresh Neon branch.
 *
 *   pnpm db:setup
 *
 * No ORM and no migration framework on purpose. One table whose shape is
 * written out in full below is cheaper to read than a schema file plus a
 * generated client plus a migration folder, and this repo has refused every
 * dependency that did not pay for itself. When there is a second table and a
 * column has to change under live data, that is the moment to reconsider.
 *
 * `--env-file` is in the package script because Node does not read
 * `.env.local` the way Next does; nothing outside `next dev|build` will.
 */
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set — run `vercel env pull .env.local` first.");
  process.exit(1);
}

const sql = neon(url);

/**
 * `items` and `customer` are JSONB rather than child tables.
 *
 * An order request is read by one person, once, as a whole — Cheria opening
 * it to knit what it says. Nothing queries across items, and the shape still
 * changes (prices and sizes are unknown, PROJECT.md open questions #1 and
 * #2). Normalising now would buy joins nobody runs and a migration every
 * time the catalogue learns something.
 *
 * `id` is a UUID because `/order/confirmed/[id]` is a URL somebody may share
 * or leave in a history: a sequential id would let anyone page through other
 * people's orders by typing numbers.
 */
await sql`
  create table if not exists orders (
    id         uuid primary key,
    created_at timestamptz not null default now(),
    status     text not null default 'requested'
               check (status in ('requested', 'confirmed', 'shipped', 'cancelled')),
    items      jsonb not null,
    customer   jsonb not null
  )
`;

await sql`create index if not exists orders_created_at_idx on orders (created_at desc)`;

const [{ count }] = await sql`select count(*)::int as count from orders`;
console.log(`orders table ready — ${count} row(s)`);
