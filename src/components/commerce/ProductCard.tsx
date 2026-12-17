"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { cn } from "@/lib/cn";
import { AvailabilityDot } from "./AvailabilityDot";
import { Badge } from "./Badge";
import { Price } from "./Price";
import { YARNS } from "@/lib/yarn";
import type { Product } from "@/content/types";

export function ProductCard({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [saved, setSaved] = useState(false);
  const shot = product.colorShots?.[active] ?? 0;
  const hero = product.images[Math.min(shot, product.images.length - 1)];

  return (
    <article className="group flex h-full flex-col">
      <div className="bg-linen relative aspect-product overflow-hidden">
        <Link href={`/product/${product.slug}`} className="relative block size-full">
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-[600ms] ease-knit group-hover:scale-[1.03]"
          />
        </Link>

        {product.badge ? (
          <Badge className="absolute top-3 left-3">{product.badge}</Badge>
        ) : null}

        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          aria-pressed={saved}
          aria-label={saved ? "შენახულიდან ამოღება" : "შენახვა"}
          className={cn(
            "bg-sand/85 absolute top-3 right-3 grid size-8 place-items-center rounded-full",
            "text-bark-70 hover:text-wine focus-visible:outline-marigold transition-colors",
            "focus-visible:outline-2 focus-visible:outline-offset-2",
            saved && "text-wine",
          )}
        >
          <Heart size={15} fill={saved ? "currentColor" : "none"} strokeWidth={1.7} />
        </button>
      </div>

      <div className="flex flex-col gap-1.5 pt-3.5">
        <Link href={`/product/${product.slug}`} className="hover-rule w-fit">
          <h3 className="text-[14.5px] leading-tight font-medium">{product.name}</h3>
        </Link>

        <Price price={product.price} compareAt={product.compareAt} />

        {product.colorways.length > 1 ? (
          <div className="mt-0.5 flex flex-wrap items-center gap-1.5" role="group" aria-label="ფერი">
            {product.colorways.map((id, i) => {
              const yarn = YARNS[id];
              const on = i === active;
              return (
                <button
                  key={id}
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  aria-label={yarn.name}
                  title={yarn.name}
                  style={{ backgroundColor: yarn.hex }}
                  className={cn(
                    "focus-visible:outline-marigold relative size-[17px] cursor-pointer rounded-full border",
                    yarn.needsBorder ? "border-bark-45/40" : "border-bark/20",
                    "focus-visible:outline-2 focus-visible:outline-offset-[3px]",
                    on && "after:border-bark after:absolute after:-inset-1 after:rounded-full after:border",
                  )}
                />
              );
            })}
          </div>
        ) : null}

        <AvailabilityDot
          availability={product.availability}
          leadTime={product.leadTime}
          className="mt-auto pt-1.5"
        />
      </div>
    </article>
  );
}
