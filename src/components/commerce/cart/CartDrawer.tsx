"use client";

import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, X } from "lucide-react";
import { CartLines, EmptyCart } from "./CartLines";
import { OrderHandoff, toDraft } from "./OrderHandoff";
import { useCart } from "./CartProvider";

/**
 * The order list as a right-hand sheet, opened by the header button and by
 * every „კალათაში დამატება".
 *
 * Radix Dialog and the same geometry as `MobileNav` on purpose: one drawer
 * construction in the site, already carrying the focus trap, the inert
 * background, the scroll lock, Escape and focus restore that DESIGN.md
 * carved Radix out for. The two are never open at once.
 *
 * Every link inside closes it through `onNavigate` and never through an
 * effect — with Cache Components the root layout stays mounted across a
 * navigation, so cleanup never runs and the drawer would hang open over the
 * new page (ARCHITECTURE.md gotcha 10).
 */
export function CartDrawer({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { lines, count } = useCart();
  const close = () => onOpenChange(false);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="bg-bark/35 fixed inset-0 z-[60]" />
        <Dialog.Content
          aria-describedby={undefined}
          className="border-rule bg-paper fixed inset-y-0 right-0 z-[61] flex w-[min(92vw,420px)] flex-col border-l"
        >
          <div className="border-rule bg-sage flex h-(--header-h) shrink-0 items-center justify-between border-b px-5">
            <Dialog.Title className="font-display flex items-baseline gap-2.5 text-[15px] tracking-[0.12em]">
              ᲙᲐᲚᲐᲗᲐ
              {count > 0 ? (
                <span className="text-bark-45 font-body text-[12.5px] tracking-normal tabular-nums">
                  {count} ნივთი
                </span>
              ) : null}
            </Dialog.Title>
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
            {lines.length ? (
              <CartLines lines={lines} onNavigate={close} />
            ) : (
              <EmptyCart onNavigate={close} />
            )}
          </div>

          {lines.length ? (
            <div className="border-rule shrink-0 border-t p-5">
              <OrderHandoff draft={toDraft(lines)} />
              <Link
                href="/cart"
                onNavigate={close}
                className="text-bark-70 hover:text-bark hover-rule focus-visible:outline-marigold mx-auto mt-3.5 flex w-fit items-center gap-1.5 text-[13.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                სრული სია და შენიშვნა
                <ArrowRight size={14} className="nudge-e" />
              </Link>
            </div>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
