"use client";

import { usePathname } from "next/navigation";

/**
 * The only part of the header that depends on URL data, which is why it is
 * the only part inside a Suspense boundary.
 *
 * The Header lives in the root layout, shared by every route including ones
 * with params the shell does not know, so the boundary is required
 * unconditionally — not just on dynamic routes. Making the whole header a
 * Client Component instead would fail the production build
 * (see messages/blocking-prerender-client-hook.md).
 *
 * `data-active` lets the parent <Link> restyle itself via `has-data-active:`
 * without lifting the hook up.
 */
export function ActiveMark({ href }: { href: string }) {
  const pathname = usePathname();

  // Links carrying a query (?sort=new) share a pathname with their plain
  // counterpart, so marking them would light up two items at once.
  if (href.includes("?")) return null;

  const on = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  if (!on) return null;

  return (
    <span
      data-active
      aria-hidden="true"
      className="bg-moss absolute inset-x-0 -bottom-[9px] h-[2px]"
    />
  );
}
