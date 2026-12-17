"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { InstagramGlyph } from "@/components/ui/InstagramGlyph";
import { cn } from "@/lib/cn";
import { composeOrderMessage, ORDER_CHANNEL, submitOrder, type OrderDraft } from "@/lib/order";
import type { ResolvedLine } from "./CartProvider";

export const toDraft = (lines: ResolvedLine[], note?: string): OrderDraft => ({
  pieces: lines.map((line) => ({
    slug: line.slug,
    name: line.entry.name,
    yarn: line.yarn,
    qty: line.qty,
  })),
  note,
});

/**
 * The one control that can complete an order today.
 *
 * Solid moss, because DESIGN.md gives that colour to the order channel and
 * nothing else — and this is that channel, now carrying the list with it.
 * It stays an `<a>`: the browser opens the DM through its own navigation,
 * while `submitOrder` writes the clipboard inside the same click. A
 * `window.open()` after an `await` is what pop-up blockers exist to stop.
 *
 * The copy can still be refused — an insecure origin, or the document losing
 * focus to the new tab before the write settles. That is why the exact text
 * is always one disclosure away rather than only on failure: the fallback is
 * already on the page, and a visitor can see what they are about to send.
 */
export function OrderHandoff({
  draft,
  showMessage = false,
  className,
}: {
  draft: OrderDraft;
  showMessage?: boolean;
  className?: string;
}) {
  const [copied, setCopied] = useState<boolean | null>(null);

  return (
    <div className={className}>
      <a
        href={ORDER_CHANNEL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          void submitOrder(draft).then((outcome) => setCopied(outcome.copied));
        }}
        className="hover-ink bg-moss text-sand focus-visible:outline-marigold flex items-center justify-center gap-2 px-6 py-3.5 text-center text-[14.5px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <InstagramGlyph size={16} className="shrink-0" />
        სიის კოპირება და მოგვწერეთ
        <ArrowUpRight size={16} className="nudge-ne shrink-0" />
      </a>

      {copied === null ? null : (
        <p
          role="status"
          className={cn(
            "mt-2.5 flex items-start gap-1.5 text-[13px] leading-relaxed",
            copied ? "text-moss-deep" : "text-wine",
          )}
        >
          {copied ? <Check size={14} className="mt-0.5 shrink-0" /> : null}
          {copied
            ? "სია დაკოპირდა — ჩასვით მიმოწერაში და გამოგვიგზავნეთ."
            : "სია ვერ დაკოპირდა. ქვემოთ ნახავთ ტექსტს — დააკოპირეთ ხელით."}
        </p>
      )}

      {showMessage ? <OrderMessage draft={draft} /> : null}
    </div>
  );
}

function OrderMessage({ draft }: { draft: OrderDraft }) {
  const message = composeOrderMessage(draft);
  return (
    <details className="border-rule-soft mt-4 border-t">
      <summary className="focus-visible:outline-marigold text-bark-70 flex cursor-pointer list-none items-center justify-between py-3 text-[13.5px] focus-visible:outline-2 focus-visible:-outline-offset-2 [&::-webkit-details-marker]:hidden">
        რა ტექსტი დაკოპირდება
        <span aria-hidden="true" className="text-bark-45">
          +
        </span>
      </summary>
      <textarea
        readOnly
        value={message}
        rows={Math.min(12, message.split("\n").length + 1)}
        aria-label="შეკვეთის ტექსტი"
        onFocus={(event) => event.currentTarget.select()}
        className="border-rule bg-paper text-bark-70 focus-visible:outline-marigold mb-4 w-full resize-none border p-3 text-[13.5px] leading-relaxed focus-visible:outline-2 focus-visible:-outline-offset-2"
      />
    </details>
  );
}
