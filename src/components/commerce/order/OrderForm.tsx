"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { browser } from "react-dom";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InstagramGlyph } from "@/components/ui/InstagramGlyph";
import { useCart } from "@/components/commerce/cart/CartProvider";
import { CartLines, EmptyCart } from "@/components/commerce/cart/CartLines";
import { ORDER_CHANNEL } from "@/lib/order";
import { cn } from "@/lib/cn";

/**
 * The order request form.
 *
 * Browser-only for the same reason `/cart` is: the list it submits lives in
 * `localStorage`, and a prerendered shell would tell someone holding three
 * pieces that their cart is empty.
 *
 * The fields are the fewest that let Cheria answer: who, where to reach
 * them, where it ships. **No email, because nothing sends one**; no price,
 * because none is published; no address, because the conversation that
 * settles the price settles the address too. Each one of those is a field
 * that would have to be asked for twice if it were wrong, and a field
 * nobody uses is a field people abandon the form at.
 *
 * Native HTML constraints here, Zod on the server — the server is the
 * authority (`src/lib/order-schema.ts`), these are only the browser's own
 * feedback, and they keep a validator out of the bundle.
 */

const MESSAGES: Record<string, string> = {
  invalid: "რაღაც არ გამოვიდა — გადახედეთ შევსებულ ველებს.",
  unavailable: "ერთი ნივთი ვეღარ შევკვეთეთ. დაუბრუნდით კალათას და გადაამოწმეთ.",
  busy: "ერთ წუთს მოიცადეთ და ისევ სცადეთ.",
  server: "ვერ გავაგზავნეთ. სცადეთ ხელახლა, ან მოგვწერეთ პირად შეტყობინებაში.",
};

export function OrderForm() {
  use(browser("The order list is stored in localStorage and exists only in the browser."));
  const router = useRouter();
  const { lines, clear } = useCart();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!lines.length) return <EmptyCart />;

  async function send(formData: FormData) {
    setError(null);
    setSending(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          items: lines.map((line) => ({
            slug: line.slug,
            yarn: line.yarn,
            qty: line.qty,
          })),
          customer: {
            name: String(formData.get("name") ?? ""),
            contact: String(formData.get("contact") ?? ""),
            place: String(formData.get("place") ?? ""),
            note: String(formData.get("note") ?? "") || undefined,
          },
          website: String(formData.get("website") ?? ""),
        }),
      });

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        setError(MESSAGES[body?.error ?? "server"] ?? MESSAGES.server);
        setSending(false);
        return;
      }

      const { id } = (await response.json()) as { id: string };
      // Cleared only once the order is somewhere else. A cart emptied before
      // the response is a cart lost to a dropped connection.
      clear();
      router.push(`/order/confirmed/${id}`);
    } catch {
      setError(MESSAGES.server);
      setSending(false);
    }
  }

  return (
    <>
      <div className="border-rule-soft flex items-baseline justify-between border-b pb-3">
        <h2 className="text-bark-45 font-display text-[11.5px] tracking-[0.15em]">ᲨᲔᲙᲕᲔᲗᲐ</h2>
        <Link href="/cart" className="hover-rule text-bark-45 text-[13px]">
          კალათის შეცვლა
        </Link>
      </div>

      <div className="mt-4">
        <CartLines lines={lines} variant="page" />
      </div>

      <form action={send} className="border-rule bg-linen mt-7 border p-[clamp(16px,2.5vw,24px)]">
        <Field
          name="name"
          label="სახელი"
          required
          minLength={2}
          maxLength={80}
          autoComplete="name"
        />
        <Field
          name="contact"
          label="ტელეფონი ან Instagram"
          hint="რომელიც გირჩევნიათ — ორივეზე გპასუხობთ."
          required
          minLength={3}
          maxLength={120}
          autoComplete="tel"
        />
        <Field
          name="place"
          label="ქალაქი და ქვეყანა"
          required
          minLength={2}
          maxLength={120}
          autoComplete="address-level2"
        />
        <Field
          name="note"
          label="შენიშვნა"
          hint="სხვა ფერი? სხვა ვადა? რაც გაინტერესებთ, აქვე დაწერეთ."
          maxLength={500}
          textarea
        />

        {/* Honeypot: off-screen, unlabelled, skipped by the keyboard and
            hidden from assistive tech. A person never sees it; a form-filling
            bot fills every field it finds, and the server rejects any body
            where this one is not empty. */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            defaultValue=""
          />
        </div>

        {error ? (
          <p role="alert" className="text-wine mt-4 text-[13.5px] leading-relaxed">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={sending}
          className={cn(
            "focus-visible:outline-marigold mt-5 w-full px-6 py-3.5 text-[14.5px] font-medium",
            "focus-visible:outline-2 focus-visible:outline-offset-2",
            sending
              ? "border-rule text-bark-45 cursor-wait border"
              : "hover-ink border-bark text-bark cursor-pointer border [--ink-color:var(--color-rule)]",
          )}
        >
          {sending ? "იგზავნება…" : "შეკვეთის გაგზავნა"}
        </button>

        {/* The channel that has taken every order this brand has ever had
            stays one tap away, and stays moss. DESIGN.md's button rule. */}
        <a
          href={ORDER_CHANNEL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-bark-70 hover:text-bark hover-rule focus-visible:outline-marigold mx-auto mt-4 flex w-fit items-center gap-1.5 text-[13.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <InstagramGlyph size={14} className="shrink-0" />
          ან მოგვწერეთ პირად შეტყობინებაში
          <ArrowUpRight size={14} className="nudge-ne shrink-0" />
        </a>
      </form>
    </>
  );
}

function Field({
  name,
  label,
  hint,
  textarea,
  ...props
}: {
  name: string;
  label: string;
  hint?: string;
  textarea?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const className =
    "border-rule bg-paper placeholder:text-bark-45 focus-visible:outline-marigold mt-2 w-full border p-3 text-[14.5px] leading-relaxed focus-visible:outline-2 focus-visible:-outline-offset-2";
  return (
    <div className="mt-5 first:mt-0">
      <label htmlFor={name} className="block text-[14px] font-medium">
        {label}
        {props.required ? null : <span className="text-bark-45 font-normal"> — სურვილისამებრ</span>}
      </label>
      {hint ? <p className="text-bark-45 mt-1 text-[12.5px]">{hint}</p> : null}
      {textarea ? (
        <textarea id={name} name={name} rows={3} maxLength={props.maxLength} className={cn(className, "resize-none")} />
      ) : (
        <input id={name} name={name} type="text" {...props} className={className} />
      )}
    </div>
  );
}
