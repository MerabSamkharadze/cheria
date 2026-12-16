import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/lib/products";
import { ProductCard } from "@/components/commerce/ProductCard";
import { KnitSurface } from "@/components/texture/KnitSurface";

export default function Home() {
  return (
    <main>
      {/* ── hero: a real photo, text sat on the quiet side of the frame ── */}
      <section className="relative">
        <div className="bg-linen relative h-[min(78svh,680px)] w-full overflow-hidden">
          <Image
            src="/products/sunflower-set/1.jpg"
            alt="მოდელი ჩერიას მზესუმზირის ნაკრებში — ქუდი, შარფი და ხელთათმნები"
            fill
            preload
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[50%_36%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2b2419]/72 via-[#2b2419]/18 to-transparent" />

          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto max-w-[1440px] px-[clamp(16px,4vw,48px)] pb-11">
              <p className="text-paper/70 font-display mb-3 text-[11.5px] tracking-[0.15em]">
                ᲖᲐᲛᲗᲠᲘᲡ ᲙᲝᲚᲔᲥᲪᲘᲐ 2026
              </p>
              <h1 className="text-paper max-w-[15ch] text-[clamp(34px,5.6vw,68px)] leading-[1.04] font-extrabold tracking-[-0.02em]">
                ყოველი მარყუჟი ხელითაა გაკეთებული
              </h1>
              <p className="text-paper/85 mt-4 max-w-[44ch] text-[16.5px] leading-relaxed">
                ნაქსოვი ბალაკლავები, ქუდები და ხელთათმნები — დამზადებულია თბილისში, შეკვეთით,
                თქვენს ფერში.
              </p>
              <Link
                href="/product/sunflower-set"
                className="bg-sand text-bark hover:bg-paper mt-7 inline-flex items-center gap-2 px-7 py-3.5 text-[14.5px] font-medium transition-colors"
              >
                კოლექციის ნახვა <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── trust strip ─────────────────────────────────────────────── */}
      <div className="border-rule bg-paper border-b">
        <ul className="text-bark-70 mx-auto grid max-w-[1440px] gap-y-3 px-[clamp(16px,4vw,48px)] py-5 text-[13.5px] sm:grid-cols-3">
          <li>
            <b className="text-bark font-medium">100% ხელნაკეთი</b> · ერთ ნივთზე 8–14 საათი
          </li>
          <li>
            <b className="text-bark font-medium">თქვენს ფერში</b> · 12 ძაფის ფერი
          </li>
          <li>
            <b className="text-bark font-medium">ვაგზავნით მსოფლიოში</b> · ევროპა და აშშ
          </li>
        </ul>
      </div>

      <div className="mx-auto max-w-[1440px] px-[clamp(16px,4vw,48px)]">
        <section className="py-[clamp(48px,7vw,96px)]">
          <div className="mb-8 flex items-end justify-between gap-6">
            <h2 className="text-[clamp(26px,3.4vw,42px)] leading-tight font-extrabold tracking-[-0.015em]">
              ყველაზე მოთხოვნადი
            </h2>
            <Link href="/product/star-gloves" className="text-[14px] underline underline-offset-4">
              ყველას ნახვა
            </Link>
          </div>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-[clamp(14px,2vw,26px)]">
            {PRODUCTS.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      </div>

      {/* ── one knit band: the texture system earning its keep as a
             section ground rather than as a stand-in for photography ── */}
      <KnitSurface yarn="moss" gauge="chunky" quiet as="section" className="py-[clamp(48px,7vw,88px)]">
        <div className="mx-auto max-w-[1440px] px-[clamp(16px,4vw,48px)]">
          <p className="text-paper/70 font-display mb-3 text-[11.5px] tracking-[0.15em]">
            ᲩᲕᲔᲜ ᲨᲔᲡᲐᲮᲔᲑ
          </p>
          <h2 className="text-paper max-w-[18ch] text-[clamp(24px,3.2vw,40px)] leading-[1.1] font-extrabold tracking-[-0.015em]">
            ყველაფერი ხელით იქსოვება. ორი ზუსტად ერთნაირი არ არსებობს.
          </h2>
          <p className="text-paper/80 mt-4 max-w-[50ch] text-[15.5px] leading-relaxed">
            ჩვენ არ გვაქვს საწყობი. ყოველი შეკვეთა ცალკე იქსოვება თქვენთვის არჩეულ ფერში —
            ამიტომაც გვჭირდება რამდენიმე დღე.
          </p>
        </div>
      </KnitSurface>
    </main>
  );
}
