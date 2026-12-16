"use client";

import { Suspense } from "react";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Motif } from "@/components/texture/Motif";
import { useDisclosure } from "@/components/ui/Disclosure";
import { cn } from "@/lib/cn";
import { ActiveMark, NAV_RULE } from "./ActiveMark";
import type { MenuColumn } from "@/content/navigation";

export type MegaPromo = { href: string; src: string; alt: string; eyebrow: string; title: string; cta: string };

/** The trigger is a button, not a link: column 1's "ყველა ნივთი" is the
 *  destination, which keeps the disclosure usable by touch and keyboard
 *  without a hover trap. */
export function MegaMenu({
  label,
  href,
  hrefs,
  columns,
  promo,
}: {
  label: string;
  href: string;
  hrefs: string[];
  columns: MenuColumn[];
  promo?: MegaPromo;
}) {
  const { open, setOpen, close, rootRef, triggerRef, onBlurCapture, panelId } = useDisclosure();

  return (
    <div ref={rootRef} onBlurCapture={onBlurCapture} className="contents">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "focus-visible:outline-marigold relative flex cursor-pointer items-center gap-1 pb-[9px] text-[14.5px] transition-colors",
          "focus-visible:outline-2 focus-visible:outline-offset-2",
          open ? "text-bark" : "hover:text-bark/60",
        )}
      >
        {label}
        <ChevronDown
          size={13}
          strokeWidth={2}
          className={cn("transition-transform duration-200 motion-reduce:transition-none", open && "rotate-180")}
        />
        {open ? (
          <span className={NAV_RULE} />
        ) : (
          // The trigger carries the section's active state as well, so a route
          // like /shop/hats — inside the section but not itself a nav item —
          // is not left with nothing marked. Suppressed while open so the two
          // rules never stack.
          <Suspense fallback={null}>
            <ActiveMark href={href} hrefs={hrefs} />
          </Suspense>
        )}
      </button>

      {/* Dim sits BELOW the header's z-50 on purpose: the page darkens while
          the header and the open panel stay bright, as the reference does. */}
      {open ? (
        <div
          aria-hidden="true"
          onClick={() => close()}
          className="fixed inset-x-0 top-[60px] bottom-0 z-40 bg-bark/35"
        />
      ) : null}

      <div
        id={panelId}
        hidden={!open}
        className="border-rule bg-paper absolute inset-x-0 top-full z-50 border-b"
      >
        <div className="page-shell grid gap-x-8 gap-y-7 py-9 lg:grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,1.5fr)]">
          {columns.map((col, i) => (
            <nav key={i} aria-label={col.caps?.trim() || label}>
              {col.caps ? (
                <p className="text-bark-45 font-display mb-3.5 text-[11px] tracking-[0.15em]">
                  {col.caps}
                </p>
              ) : null}
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onNavigate={() => close()}
                      className="hover:text-bark/60 group/link flex items-center gap-2 text-[14px] transition-colors"
                    >
                      {l.motif ? (
                        <Motif id={l.motif} size={13} className="text-bark-45 shrink-0" />
                      ) : null}
                      {l.label}
                      {l.count !== undefined ? (
                        <span className="text-bark-45 text-[12px] tabular-nums">{l.count}</span>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {promo ? (
            <Link
              href={promo.href}
              onNavigate={() => close()}
              className="bg-linen group/promo relative hidden overflow-hidden lg:block"
            >
              <Image src={promo.src} alt={promo.alt} fill sizes="380px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2b2419]/80 via-[#2b2419]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-paper/70 font-display mb-1.5 text-[10.5px] tracking-[0.15em]">
                  {promo.eyebrow}
                </p>
                <p className="text-paper text-[19px] leading-tight font-extrabold tracking-[-0.01em]">
                  {promo.title}
                </p>
                <span className="bg-sand text-bark group-hover/promo:bg-paper mt-3.5 inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium transition-colors">
                  {promo.cta} <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
