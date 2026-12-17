"use client";

import { useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Motif } from "@/components/texture/Motif";
import type { MotifId } from "@/content/types";
import { BrandMark, Wordmark } from "./BrandMark";

type Row = { label: string; href: string; count: number; motif?: MotifId };

/**
 * Below `lg` the site previously had NO navigation at all — the nav was
 * `hidden lg:flex` with no hamburger. For an audience arriving from Instagram
 * reels, that was the majority of visitors.
 *
 * Radix Dialog rather than hand-rolled: DESIGN.md rejects shadcn/ui but
 * explicitly carves out Radix "where accessibility is genuinely hard:
 * Dialog (cart, mobile filters)". A drawer needs a focus trap, inert
 * background, scroll lock, Escape and focus restore — ~200 lines where every
 * bug is an a11y regression on the primary mobile nav.
 *
 * Groups use native <details>, matching the PDP accordions: 21 flat rows is
 * too many at 390px, and DOM state survives navigation without React state.
 */
export function MobileNav({
  categories,
  collections,
}: {
  categories: Row[];
  collections: Row[];
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="მენიუ"
          className="hover-ink focus-visible:outline-marigold -mr-2.5 grid size-10 cursor-pointer place-items-center focus-visible:outline-2 lg:hidden [--ink-color:var(--color-sand)]"
        >
          <Menu size={20} strokeWidth={1.6} />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="bg-bark/35 fixed inset-0 z-[60]" />
        {/* Paper, not sand: DESIGN.md's raised-surface tone, the same ground
            as the sticky bar this drawer slides out from. */}
        <Dialog.Content
          aria-describedby={undefined}
          className="border-rule bg-paper fixed inset-y-0 right-0 z-[61] flex w-[min(92vw,420px)] flex-col border-l"
        >
          <div className="border-rule bg-sage flex h-(--header-h) shrink-0 items-center justify-between border-b px-5">
            {/* The header lockup itself, so the drawer's title row lines up
                with the bar it replaced — same height, same ground, same
                daisy, same capitals. See BrandMark.tsx. */}
            <div className="flex items-center gap-2.5">
              <BrandMark className="size-7" />
              <Dialog.Title asChild>
                <Wordmark />
              </Dialog.Title>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="დახურვა"
                className="hover-ink focus-visible:outline-marigold -mr-2 grid size-11 cursor-pointer place-items-center focus-visible:outline-2 [--ink-color:var(--color-sand)]"
              >
                <X size={20} strokeWidth={1.6} />
              </button>
            </Dialog.Close>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">
            <Link
              href="/shop"
              onNavigate={close}
              className="border-rule-soft block border-b py-3 text-[15.5px] font-medium"
            >
              ყველა ნივთი
            </Link>

            <Link
              href="/about"
              onNavigate={close}
              className="border-rule-soft block border-b py-3 text-[15.5px] font-medium"
            >
              ჩვენ შესახებ
            </Link>

            <Group caps="ᲛᲐᲦᲐᲖᲘᲐ" rows={categories} onNavigate={close} defaultOpen />
            <Group caps="ᲙᲝᲚᲔᲥᲪᲘᲔᲑᲘ" rows={collections} onNavigate={close} />
          </div>

          <div className="border-rule shrink-0 border-t p-5">
            {/* Moss, like the bar's own CTA: one colour for the one order
                channel, wherever it appears. */}
            <a
              href="https://www.instagram.com/cheria_fotine/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover-ink bg-moss text-sand flex items-center justify-center gap-2 px-5 py-3.5 text-[14.5px] font-medium"
            >
              მოგვწერეთ პირად შეტყობინებაში <ArrowUpRight size={16} className="nudge-ne" />
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Group({
  caps,
  rows,
  onNavigate,
  defaultOpen,
}: {
  caps: string;
  rows: Row[];
  onNavigate: () => void;
  defaultOpen?: boolean;
}) {
  return (
    <details open={defaultOpen} className="border-rule-soft border-b">
      <summary className="font-display text-bark-45 flex cursor-pointer list-none items-center justify-between py-3.5 text-[11.5px] tracking-[0.15em] [&::-webkit-details-marker]:hidden">
        {caps}
        <span className="text-bark-45 text-[15px] transition-transform">+</span>
      </summary>
      <ul className="flex flex-col gap-0.5 pb-3">
        {rows.map((r) => (
          <li key={r.href}>
            <Link
              href={r.href}
              onNavigate={onNavigate}
              className="hover-ink -mx-2 flex items-center gap-2.5 rounded-none px-2 py-2.5 text-[15px] [--ink-color:var(--color-linen)]"
            >
              {r.motif ? <Motif id={r.motif} size={14} className="text-bark-45 shrink-0" /> : null}
              {r.label}
              <span className="text-bark-45 ml-auto text-[12.5px] tabular-nums">{r.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
