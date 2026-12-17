"use client";

import { use } from "react";
import Link from "next/link";
import { browser } from "react-dom";

/**
 * The one link only the admin sees.
 *
 * Browser-only (`use(browser())`), for the same reason the cart badge is: the
 * flag lives in a cookie, the header is in a prerendered layout shared by
 * every visitor, and reading a cookie on the server would make all 47 static
 * pages dynamic to light one link.
 *
 * The cookie is set by `src/proxy.ts` on a successful `/admin` sign-in and is
 * a hint, not a key — see the comment there. Someone who forges it gets a
 * link to a page that asks for the password.
 */
export function AdminLink() {
  use(browser("The admin flag is a cookie, readable only in the browser."));

  const signedIn = document.cookie
    .split("; ")
    .some((pair) => pair === "cheria_admin=1");
  if (!signedIn) return null;

  return (
    <Link
      href="/admin/orders"
      className="focus-visible:outline-marigold inline-flex items-center gap-1.5 font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <span aria-hidden="true" className="bg-marigold size-[5px] shrink-0 rounded-full" />
      შეკვეთები
    </Link>
  );
}
