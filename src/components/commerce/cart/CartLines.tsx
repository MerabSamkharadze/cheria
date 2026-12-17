"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { MAX_QTY } from "@/lib/cart";
import { YARNS } from "@/lib/yarn";
import { AvailabilityDot } from "../AvailabilityDot";
import { useCart, type ResolvedLine } from "./CartProvider";

/**
 * The order list itself — one row per piece and colourway, in the drawer and
 * on `/cart`. The two differ only in whether the lead time is spelled out:
 * everything in the catalogue is made to order, so eight identical marigold
 * lines in a 420px drawer is noise, while on the page the shopper is one
 * click from sending and the wait is the thing they want to know.
 */
export function CartLines({
  lines,
  variant = "drawer",
  onNavigate,
}: {
  lines: ResolvedLine[];
  variant?: "drawer" | "page";
  onNavigate?: () => void;
}) {
  const { setQty, remove } = useCart();
  const page = variant === "page";

  return (
    <ul className="divide-rule-soft divide-y">
      {lines.map((line) => {
        const yarn = YARNS[line.yarn];
        const href = `/product/${line.slug}`;
        return (
          <li key={`${line.slug}:${line.yarn}`} className="flex gap-3.5 py-4 first:pt-0">
            {/* aria-hidden + tabIndex -1: the name below is the same link, and
                a second link carrying only an empty-alt image would be a
                nameless tab stop. */}
            <Link
              href={href}
              onNavigate={onNavigate}
              aria-hidden="true"
              tabIndex={-1}
              className={cn(
                "bg-linen relative aspect-product shrink-0 overflow-hidden",
                page ? "w-[68px]" : "w-14",
              )}
            >
              <Image
                src={line.entry.image.src}
                alt=""
                fill
                sizes="68px"
                className="object-cover"
              />
            </Link>

            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-2">
                <Link href={href} onNavigate={onNavigate} className="hover-rule w-fit">
                  <h3 className="text-[14.5px] leading-tight font-medium">{line.entry.name}</h3>
                </Link>
                <button
                  type="button"
                  onClick={() => remove(line.slug, line.yarn)}
                  aria-label={`${line.entry.name} — წაშლა`}
                  className="text-bark-45 hover:text-wine focus-visible:outline-marigold -mt-1 -mr-1 grid size-7 shrink-0 cursor-pointer place-items-center transition-colors focus-visible:outline-2"
                >
                  <X size={15} strokeWidth={1.7} />
                </button>
              </div>

              <p className="text-bark-45 mt-1.5 flex items-center gap-1.5 text-[12.5px]">
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: yarn.hex }}
                  className={cn(
                    "size-[11px] shrink-0 rounded-full border",
                    yarn.needsBorder ? "border-bark-45/40" : "border-bark/20",
                  )}
                />
                {yarn.name}
              </p>

              {page ? (
                <AvailabilityDot
                  availability={line.entry.availability}
                  leadTime={line.entry.leadTime}
                  className="mt-1.5"
                />
              ) : null}

              <div className="mt-2.5 flex items-center gap-2.5">
                <div className="border-rule flex items-center border">
                  <Stepper
                    label="შემცირება"
                    onClick={() => setQty(line.slug, line.yarn, line.qty - 1)}
                  >
                    <Minus size={13} />
                  </Stepper>
                  <span className="w-7 text-center text-[13.5px] tabular-nums">{line.qty}</span>
                  <Stepper
                    label="გაზრდა"
                    disabled={line.qty >= MAX_QTY}
                    onClick={() => setQty(line.slug, line.yarn, line.qty + 1)}
                  >
                    <Plus size={13} />
                  </Stepper>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Stepper({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cn(
        "focus-visible:outline-marigold grid size-8 place-items-center focus-visible:outline-2 focus-visible:-outline-offset-2",
        disabled ? "text-bark-45/50" : "hover-ink cursor-pointer [--ink-color:var(--color-linen)]",
      )}
    >
      {children}
    </button>
  );
}

/**
 * One empty state, read in two places. „რასაც აირჩევთ, აქ მოგროვდება" is the
 * homely construction VOICE.md asks for — active, and with no product name
 * dropped into it, so nothing has to be inflected.
 */
export function EmptyCart({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="py-6">
      <p className="text-[15.5px] font-medium">კალათაში ჯერ არაფერია.</p>
      <p className="text-bark-70 mt-1.5 text-[14.5px] leading-relaxed">
        რასაც აირჩევთ, აქ მოგროვდება.
      </p>
      <Link
        href="/shop"
        onNavigate={onNavigate}
        className="hover-ink border-bark text-bark focus-visible:outline-marigold mt-4 inline-block border px-5 py-2.5 text-[14px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 [--ink-color:var(--color-rule)]"
      >
        ნახეთ ყველა ნივთი
      </Link>
    </div>
  );
}
