import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

/**
 * A blank grid reads as a bug. A category with a real intro and no products
 * yet is an honest state — the pieces exist, the photographs do not. The
 * Instagram link is the brand's actual order channel while that is true.
 */
export function EmptyCategory({ name }: { name: string }) {
  return (
    <div className="border-rule bg-linen mt-10 border px-6 py-12 text-center">
      <p className="text-[17px] font-medium">ამ კატეგორიაში ჯერ ფოტოები არ გვაქვს</p>
      <p className="text-bark-70 mx-auto mt-2.5 max-w-[46ch] text-[14.5px] leading-relaxed">
        {name} იქსოვება, უბრალოდ ჯერ არ გადაგვიღია. ნახეთ ინსტაგრამზე, ან დაგვიწერეთ —
        გაჩვენებთ რა გვაქვს.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/shop"
          className="bg-bark text-sand hover:bg-moss-deep inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium transition-colors"
        >
          ყველა ნივთი <ArrowRight size={15} />
        </Link>
        <a
          href="https://www.instagram.com/cheria_fotine/"
          target="_blank"
          rel="noopener noreferrer"
          className="border-bark hover:bg-sand inline-flex items-center gap-2 border px-6 py-3 text-[14px] font-medium transition-colors"
        >
          ინსტაგრამი <ArrowUpRight size={15} />
        </a>
      </div>
    </div>
  );
}
