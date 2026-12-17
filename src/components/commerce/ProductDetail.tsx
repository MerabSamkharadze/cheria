"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";
import { InstagramGlyph } from "@/components/ui/InstagramGlyph";
import { useCart } from "./cart/CartProvider";
import { AVAILABILITY_COPY, AvailabilityDot } from "./AvailabilityDot";
import { Badge } from "./Badge";
import { Price } from "./Price";
import { YARNS } from "@/lib/yarn";
import type { Product } from "@/content/types";

export function ProductDetail({ product }: { product: Product }) {
  const { add } = useCart();
  const [shot, setShot] = useState(0);
  const [color, setColor] = useState(0);
  // The brand has published no measurements, so `sizes` is empty and the
  // picker does not render at all — the same honesty rule as `price`. When
  // real sizes arrive the block comes back and `needsSize` starts gating the
  // button again; nothing else has to change.
  const sizes = product.sizes ?? [];
  const [size, setSize] = useState<string | null>(sizes.length === 1 ? sizes[0].id : null);
  const needsSize = sizes.length > 1;
  const sizeChosen = !needsSize || size !== null;
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const yarn = YARNS[product.colorways[color]];
  const soldOut = product.availability === "sold-out";

  return (
    <div className="grid items-start gap-[clamp(24px,4vw,64px)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      {/* ── gallery ─────────────────────────────────────────────────── */}
      <div className="lg:sticky lg:top-[84px]">
        <div className="bg-linen relative aspect-product overflow-hidden">
          <Image
            src={product.images[shot].src}
            alt={product.images[shot].alt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover"
          />
        </div>

        {product.images.length > 1 ? (
          <div className="mt-2 flex gap-2">
            {product.images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setShot(i)}
                aria-pressed={i === shot}
                aria-label={`ფოტო ${i + 1}`}
                className={cn(
                  "bg-linen focus-visible:outline-marigold relative aspect-square flex-1 overflow-hidden border",
                  "focus-visible:outline-2 focus-visible:outline-offset-2",
                  i === shot ? "border-bark" : "border-transparent",
                )}
              >
                <Image src={img.src} alt="" fill sizes="120px" className="object-cover" />
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {/* ── buy column ──────────────────────────────────────────────── */}
      <div>
        {product.badge ? (
          <Badge tone="linen" className="mb-3.5 inline-block">
            {product.badge}
          </Badge>
        ) : null}

        <h1 className="text-[clamp(28px,3.4vw,44px)] leading-[1.08] font-extrabold tracking-[-0.015em]">
          {product.name}
        </h1>

        <Price price={product.price} compareAt={product.compareAt} size="lg" className="mt-3" />

        <p className="text-bark-70 mt-4 max-w-[52ch] text-[15.5px] leading-relaxed">
          {product.blurb}
        </p>

        {/* colour */}
        <div className="border-rule-soft mt-6 border-t pt-5">
          <p className="text-[13px]">
            <span className="text-bark-45">ფერი:</span>{" "}
            <span className="font-medium">{yarn.name}</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-2.5" role="group" aria-label="ფერი">
            {product.colorways.map((id, i) => {
              const y = YARNS[id];
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setColor(i);
                    const next = product.colorShots?.[i];
                    if (next !== undefined && next < product.images.length) setShot(next);
                  }}
                  aria-pressed={i === color}
                  aria-label={y.name}
                  title={y.name}
                  style={{ backgroundColor: y.hex }}
                  className={cn(
                    "focus-visible:outline-marigold relative size-[26px] cursor-pointer rounded-full border",
                    y.needsBorder ? "border-bark-45/40" : "border-bark/20",
                    "focus-visible:outline-2 focus-visible:outline-offset-[3px]",
                    i === color &&
                      "after:border-bark after:absolute after:-inset-[5px] after:rounded-full after:border",
                  )}
                />
              );
            })}
          </div>
        </div>

        {/* size — absent until the brand supplies real measurements */}
        {sizes.length > 0 ? (
        <div className="border-rule-soft mt-5 border-t pt-5">
          <p className="text-bark-45 text-[13px]">ზომა</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSize(s.id)}
                aria-pressed={size === s.id}
                title={s.note}
                className={cn(
                  "focus-visible:outline-marigold min-w-[64px] cursor-pointer border px-4 py-2.5 text-[13.5px] transition-colors",
                  "focus-visible:outline-2 focus-visible:outline-offset-2",
                  size === s.id
                    ? "border-bark bg-bark text-sand"
                    : "border-rule hover:border-bark-45 hover-ink [--ink-color:var(--color-linen)]",
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
        ) : null}

        {/* buy */}
        <div className="border-rule-soft mt-5 border-t pt-5">
          <AvailabilityDot
            availability={product.availability}
            leadTime={product.leadTime}
            variant="detail"
            className="mb-4"
          />

          {/* The real order channel comes first and takes the colour. The
              cart under it is real now, but it still ends in this same DM —
              so the outline treatment stays until an order can leave the site
              on its own (PROJECT.md, phase 2). DESIGN.md's button rule — moss
              means „მოგვწერეთ", bark means an action inside the site — is
              what lets a visitor tell the two apart. */}
          <a
            href="https://www.instagram.com/cheria_fotine/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover-ink bg-moss text-sand focus-visible:outline-marigold flex items-center justify-center gap-2 px-6 py-3.5 text-[14.5px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <InstagramGlyph size={16} />
            მოგვწერეთ პირად შეტყობინებაში
            <ArrowUpRight size={16} className="nudge-ne" />
          </a>

          <div className="mt-2.5 flex items-stretch gap-2.5">
            {/* `items-stretch`, not `items-center`: the box takes its height
                from the add-to-cart button beside it, and a centred child is
                only as tall as its icon — so the hover fill painted a band
                across the middle instead of the whole key. The number keeps
                its own centring. */}
            <div className="border-bark flex items-stretch border">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="შემცირება"
                className="hover-ink grid w-11 cursor-pointer place-items-center [--ink-color:var(--color-linen)]"
              >
                <Minus size={15} />
              </button>
              <span className="grid w-8 place-items-center text-[15px] tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(9, q + 1))}
                aria-label="გაზრდა"
                className="hover-ink grid w-11 cursor-pointer place-items-center [--ink-color:var(--color-linen)]"
              >
                <Plus size={15} />
              </button>
            </div>

            <button
              type="button"
              disabled={soldOut}
              onClick={() => {
                if (!sizeChosen) return;
                // The chosen colourway is half the line: it is what has to be
                // knitted, so it travels with the slug into the cart.
                add(product.slug, product.colorways[color], qty);
                setAdded(true);
                setTimeout(() => setAdded(false), 1400);
              }}
              className={cn(
                "focus-visible:outline-marigold flex-1 cursor-pointer px-6 py-3.5 text-[14.5px] font-medium transition-colors",
                "focus-visible:outline-2 focus-visible:outline-offset-2",
                soldOut
                  ? "border-rule text-bark-45 cursor-not-allowed border"
                  : "hover-ink border-bark text-bark border [--ink-color:var(--color-rule)]",
              )}
            >
              {soldOut
                ? AVAILABILITY_COPY["sold-out"].short
                : added
                  ? "დაემატა ✓"
                  : !sizeChosen
                    ? "აირჩიეთ ზომა"
                    : product.price !== undefined
                      ? `კალათაში დამატება · ${product.price * qty} ₾`
                      : "კალათაში დამატება"}
            </button>
          </div>

          {/* One line, because one claim is all the catalogue can back.
              "გაცვლა 14 დღეში" was never told to us by the brand, and the
              share item had no handler — both gone on the same grounds as the
              prices and the sizes. */}
          <ul className="text-bark-45 mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[13px]">
            <li className="flex items-center gap-1.5">
              <Check size={13} /> ვაგზავნით საქართველოში, ევროპასა და აშშ-ში
            </li>
          </ul>
        </div>

        {/* accordions */}
        <div className="border-rule mt-7 border-t">
          <Row title="მასალა">{product.details.materials}</Row>
          <Row title="მოვლა">
            <ul className="list-disc space-y-1 pl-4">
              {product.details.care.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Row>
          {product.details.sizing ? (
            <Row title="ზომები">{product.details.sizing}</Row>
          ) : null}
          <Row title="მიწოდება">{product.details.shipping}</Row>
        </div>
      </div>
    </div>
  );
}

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="border-rule group border-b">
      <summary className="focus-visible:outline-marigold flex cursor-pointer list-none items-center justify-between py-4 text-[15px] font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 [&::-webkit-details-marker]:hidden">
        {title}
        <Plus
          size={16}
          className="text-bark-45 transition-transform group-open:rotate-45"
          strokeWidth={1.8}
        />
      </summary>
      <div className="text-bark-70 max-w-[56ch] pb-5 text-[14.5px] leading-relaxed">{children}</div>
    </details>
  );
}
