/**
 * The deployed origin, in one place.
 *
 * `layout.tsx` needs it for `metadataBase` (every absolute URL in a share
 * card resolves against it), and `sitemap.ts` and `robots.ts` need it for the
 * URLs they emit. It reads an env var rather than hardcoding a host because
 * the production domain was unknown while the site was being built; the
 * localhost fallback keeps `pnpm dev` and `pnpm build` warning-free.
 *
 * **Set `NEXT_PUBLIC_SITE_URL` on the deployment.** Without it every share
 * card points its image at `localhost` and renders as a grey box, and the
 * sitemap lists URLs nobody can fetch.
 *
 * Not to be confused with `siteOrigin()` in `src/lib/order.ts`, which reads
 * `window.location` on purpose: the order message is written in the
 * visitor's browser, where the address bar is the one host that is never a
 * guess.
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
