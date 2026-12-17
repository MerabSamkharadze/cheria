"use client";

import { usePathname, useSearchParams } from "next/navigation";

/**
 * The 2px rule under a nav item, shared with MegaMenu's open-state rule so the
 * two cannot drift apart. They sat 9px apart once — `bottom-0` here against
 * `-bottom-[9px]` there — which, with the mega menu open on a route that also
 * had an active item, drew two rules at two heights and put the lower one
 * 8px off the header's bottom hairline, reading as a doubled border.
 *
 * Every nav item now fills the bar's height (`--header-h`), so `bottom-0` is
 * the bar's own bottom edge and the rule sits directly on the hairline, like
 * a tab. `inset-x-0` matches the label exactly, since the item is sized by
 * its text. `hover-rule` draws at the same place via `--rule-offset: 0px`.
 */
export const NAV_RULE = "bg-moss absolute inset-x-0 bottom-0 h-[2px]";

/**
 * The only part of the header that depends on URL data, which is why it is
 * the only part inside a Suspense boundary.
 *
 * The Header lives in the root layout, shared by every route including ones
 * with params the shell does not know, so the boundary is required
 * unconditionally — not just on dynamic routes. Making the whole header a
 * Client Component instead would fail the production build
 * (see messages/blocking-prerender-client-hook.md). `useSearchParams` is safe
 * here for the same reason: this component never renders outside that
 * boundary.
 *
 * `data-active` lets the parent <Link> restyle itself via `has-data-active:`
 * without lifting the hook up.
 */

/**
 * How well a nav href describes the current URL. Higher wins, 0 means no
 * match. Scoring rather than a boolean because the nav contains overlapping
 * hrefs: `/collections` is a prefix of `/collections/gifts`, and a plain
 * `startsWith` lit up both at once. Longer paths outrank shorter ones so the
 * most specific entry is the single winner.
 */
function score(href: string, pathname: string, search: URLSearchParams): number {
  const [path, query] = href.split("?");

  if (query) {
    // A query href only matches when the path matches AND every parameter it
    // names is present with the same value — otherwise /shop?sort=new would
    // claim a plain /shop.
    if (path !== pathname) return 0;
    for (const [key, value] of new URLSearchParams(query)) {
      if (search.get(key) !== value) return 0;
    }
    return 3000 + href.length;
  }

  if (path === pathname) {
    // An exact path must lose to a query href on the same path, so that
    // /shop?sort=new beats /shop when the query is actually present.
    return 2000 + path.length;
  }
  if (pathname.startsWith(`${path}/`)) return 1000 + path.length;
  return 0;
}

export function ActiveMark({ href, hrefs }: { href: string; hrefs: string[] }) {
  const pathname = usePathname();
  const search = useSearchParams();

  const mine = score(href, pathname, search);
  if (mine === 0) return null;

  const best = Math.max(...hrefs.map((h) => score(h, pathname, search)));
  if (mine < best) return null;

  return (
    <span data-active aria-hidden="true" className={NAV_RULE} />
  );
}
