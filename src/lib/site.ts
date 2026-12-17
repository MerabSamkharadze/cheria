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
 *
 * **The trailing slash is stripped, and that is not cosmetic.** The variable
 * was first set as `https://…vercel.app/`, and because every consumer here
 * appends its own path, the first production deploy shipped a `robots.txt`
 * pointing at `//sitemap.xml` and a sitemap of 27 URLs like `//shop` — each
 * one a 308 redirect, i.e. a sitemap that asks a crawler to go somewhere
 * else 27 times. `metadataBase` hid it, because `new URL()` normalises.
 * Normalise here instead of relying on how the value was typed into a
 * dashboard.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");

/**
 * The brand's name and its one-sentence description, in one place.
 *
 * `layout.tsx` needs them for the title template and the share card,
 * `schema.ts` needs the same strings for the Organization and WebSite nodes.
 * Structured data that disagrees with the visible `<meta>` is worse than no
 * structured data at all, so they are read from here rather than retyped —
 * the same argument `AVAILABILITY_COPY` already makes (VOICE.md).
 *
 * The short name is the one the brand actually uses: the profile is „ჩერია ✨"
 * and she says „ჩერიაზე". The full „ჩერია ფოტინე" is the credit form, which
 * is why it is the one in `title.template` and `openGraph.siteName`.
 */
export const SITE_NAME = "ჩერია ფოტინე";
export const SITE_SHORT_NAME = "ჩერია";

export const SITE_DESCRIPTION =
  "ხელით ნაქსოვი ბალაკლავები, ქუდები, ხელთათმნები და ჩანთები. ყოველი ნივთი შეკვეთით იქსოვება — თქვენს ფერში. დამზადებულია საქართველოში.";
