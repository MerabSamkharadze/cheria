import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

/**
 * A blank grid reads as a bug. A category with a real intro and no products
 * yet is an honest state — the pieces exist, the photographs do not. The
 * Instagram link is the brand's actual order channel while that is true.
 *
 * **This deliberately takes no `name` prop.** It used to open with
 * `{name} ვქსოვთ`, which fed a NOMINATIVE facet name into a slot that needs
 * the DATIVE: `ვქსოვთ` governs its object in the dative, so the live page
 * rendered „შარფები ვქსოვთ" and „მელია ვქსოვთ" instead of „შარფებს ვქსოვთ"
 * and „მელიას ვქსოვთ". It read as correct only for the one facet whose name
 * already ends in -ს („ბავშვებს"), which is how it survived.
 *
 * Georgian inflects the noun, so a sentence cannot be built by concatenation
 * the way an English one can. Either store the inflected form in the data or
 * — as here — write a sentence that does not need it: CollectionHero prints
 * the name as the h1 directly above this box, so repeating it bought nothing
 * anyway. Same trap waits in any new string that interpolates a facet name.
 */
export function EmptyCategory() {
  return (
    <div className="border-rule bg-linen mt-10 border px-6 py-12 text-center">
      <p className="text-[17px] font-medium">ჯერ არ გადაგვიღია</p>
      <p className="text-bark-70 mx-auto mt-2.5 max-w-[46ch] text-[14.5px] leading-relaxed">
        ვქსოვთ, უბრალოდ ფოტო ჯერ არ გვაქვს. მოგვწერეთ პირადში და გაჩვენებთ,
        რა გვაქვს.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/shop"
          className="hover-ink bg-bark text-sand inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium"
        >
          ყველა ნივთი <ArrowRight size={15} className="nudge-e" />
        </Link>
        <a
          href="https://www.instagram.com/cheria_fotine/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover-ink border-bark inline-flex items-center gap-2 border px-6 py-3 text-[14px] font-medium [--ink-color:var(--color-sand)]"
        >
          მოგვწერეთ <ArrowUpRight size={15} className="nudge-ne" />
        </a>
      </div>
    </div>
  );
}
