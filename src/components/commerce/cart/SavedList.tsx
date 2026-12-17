"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { useCart } from "./CartProvider";

/**
 * The pieces marked with the heart on a card, listed where the heart can
 * finally lead somewhere.
 *
 * They are links, not add-to-cart buttons: a cart line is a piece *and* a
 * colourway, and the colourway is what Cheria has to knit. Choosing it is the
 * product page's job, so a saved piece sends you back there rather than
 * guessing a colour on your behalf.
 */
export function SavedList() {
  const { saved, unsave } = useCart();
  if (!saved.length) return null;

  return (
    <section className="border-rule mt-10 border-t pt-7">
      <h2 className="text-bark-45 font-display mb-4 text-[11.5px] tracking-[0.15em]">
        ᲨᲔᲜᲐᲮᲣᲚᲘ
      </h2>
      <ul className="grid grid-cols-2 gap-x-[clamp(10px,1.4vw,18px)] gap-y-5 sm:grid-cols-3">
        {saved.map((entry) => (
          <li key={entry.slug} className="group relative">
            <Link href={`/product/${entry.slug}`} className="block">
              <span className="bg-linen relative block aspect-product overflow-hidden">
                <Image
                  src={entry.image.src}
                  alt={entry.image.alt}
                  fill
                  sizes="(max-width: 640px) 45vw, 240px"
                  className="object-cover"
                />
              </span>
              <span className="hover-rule mt-2.5 block w-fit text-[14px] leading-tight font-medium">
                {entry.name}
              </span>
            </Link>
            <button
              type="button"
              onClick={() => unsave(entry.slug)}
              aria-label={`${entry.name} — შენახულიდან ამოღება`}
              className="bg-sand/85 text-bark-70 hover:text-wine focus-visible:outline-marigold absolute top-2.5 right-2.5 grid size-8 cursor-pointer place-items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <X size={14} strokeWidth={1.8} />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
