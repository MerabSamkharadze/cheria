import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="page-shell flex min-h-[60svh] flex-col justify-center py-[clamp(48px,8vw,120px)]">
      <p className="text-bark-45 font-display mb-3 text-[11.5px] tracking-[0.15em]">404</p>
      <h1 className="max-w-[18ch] text-[clamp(28px,4.2vw,52px)] leading-[1.06] font-extrabold tracking-[-0.02em]">
        ეს გვერდი დაიკარგა
      </h1>
      <p className="text-bark-70 mt-4 max-w-[46ch] text-[15.5px] leading-relaxed">
        შესაძლოა ბმული შეიცვალა. გადმოდით მაღაზიაში და ნახეთ — ყველა ნივთი ერთ გვერდზეა.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link
          href="/shop"
          className="hover-ink bg-bark text-sand inline-flex items-center gap-2 px-7 py-3.5 text-[14.5px] font-medium"
        >
          მაღაზია <ArrowRight size={16} className="nudge-e" />
        </Link>
        <Link
          href="/"
          className="hover-ink border-bark inline-flex items-center gap-2 border px-7 py-3.5 text-[14.5px] font-medium [--ink-color:var(--color-rule)]"
        >
          მთავარი
        </Link>
      </div>
    </main>
  );
}
