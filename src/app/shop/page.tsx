import { Suspense } from "react";
import type { Metadata } from "next";
import { CategoryTile } from "@/components/collection/CategoryTile";
import { DefaultResults, FilteredResults } from "@/components/collection/FilteredResults";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { countByCategory, getCategories, getProducts } from "@/content/source";

export const metadata: Metadata = {
  title: "მაღაზია",
  description:
    "ხელით ნაქსოვი ბალაკლავები, ქუდები, ხელთათმნები, შარფები და ჩანთები. ყოველი ნივთი შეკვეთით იქსოვება — თქვენს ფერში.",
};

const FACETS = ["avail", "color", "motif", "cat"] as const;

export default async function ShopPage({ searchParams }: PageProps<"/shop">) {
  const categories = getCategories();
  const counts = countByCategory();
  const products = getProducts();

  return (
    <main>
      <section className="border-rule bg-linen border-y">
        <div className="page-shell py-[clamp(28px,4vw,56px)]">
          <Breadcrumb items={[{ label: "ᲛᲗᲐᲕᲐᲠᲘ", href: "/" }, { label: "ᲛᲐᲦᲐᲖᲘᲐ" }]} className="mb-5" />
          <h1 className="text-[clamp(30px,4.6vw,58px)] leading-[1.05] font-extrabold tracking-[-0.02em]">
            მაღაზია
          </h1>
          <p className="text-bark-70 mt-4 max-w-[54ch] text-[15.5px] leading-relaxed">
            ყველაფერი ხელით იქსოვება — ბალაკლავიდან ჩანთამდე. აირჩიეთ კატეგორია, ან
            გადმოდით ქვემოთ და ნახეთ მთლიანი კატალოგი.
          </p>
        </div>
      </section>

      <div className="page-shell py-[clamp(36px,5vw,72px)]">
        <h2 className="text-bark-45 font-display mb-5 text-[11.5px] tracking-[0.15em]">
          ᲙᲐᲢᲔᲒᲝᲠᲘᲔᲑᲘ
        </h2>
        <div className="grid grid-cols-2 gap-[clamp(10px,1.4vw,18px)] md:grid-cols-4">
          {categories.map((c) => (
            <CategoryTile key={c.id} item={c} href={`/shop/${c.slug}`} count={counts[c.id]} />
          ))}
        </div>

      </div>

      <div className="reveal">
        <h2 className="page-shell text-bark-45 font-display mt-[clamp(20px,3vw,40px)] mb-4 text-[11.5px] tracking-[0.15em]">
          ᲧᲕᲔᲚᲐ ᲜᲘᲕᲗᲘ
        </h2>
        <Suspense fallback={<DefaultResults products={products} facetKeys={FACETS} />}>
          <FilteredResults products={products} searchParams={searchParams} facetKeys={FACETS} />
        </Suspense>
      </div>
    </main>
  );
}
