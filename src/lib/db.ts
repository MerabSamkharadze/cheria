import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

/**
 * The Postgres handle, created on first use and never at module scope.
 *
 * `neon()` throws when `DATABASE_URL` is absent, and Next evaluates module
 * scope while building — so a top-level `const sql = neon(...)` crashes
 * `next build` on any machine or CI run that has not pulled the env file,
 * before a single page renders. Hence the lazy getter.
 *
 * **Not a `Proxy`.** The usual trick for lazy clients is to wrap one in a
 * Proxy; libraries that inspect the handle (checking for a method, iterating
 * properties) then hang with no error. A plain function has no such edge.
 *
 * Pooled `DATABASE_URL` rather than `DATABASE_URL_UNPOOLED`: every caller
 * here is a short-lived request handler, which is exactly what the pooler is
 * for. The unpooled one is for migrations — see `scripts/db-setup.mjs`.
 */
// Typed as the concrete `<arrayMode, fullResults> = <false, false>` form
// rather than `ReturnType<typeof neon>`: the latter keeps the overload's
// whole union, and every `const [row] = await sql\`…\`` then fails to
// typecheck because one member of that union is not an array.
let sql: NeonQueryFunction<false, false> | null = null;

export function getSql() {
  if (!sql) {
    const url = process.env.DATABASE_URL;
    if (!url) {
      throw new Error(
        "DATABASE_URL is not set. Run `vercel env pull .env.local` (see docs/ARCHITECTURE.md).",
      );
    }
    sql = neon(url);
  }
  return sql;
}
