import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, PRODUCTS } from "@/lib/products";
import { ProductDetail } from "@/components/commerce/ProductDetail";
import { ProductCard } from "@/components/commerce/ProductCard";

// Every slug is prerendered by generateStaticParams, so there is no shell to
// stream ahead of the params read — opt out of the instant shell instead of
// wrapping the whole page in a Suspense boundary that would never show.
export const instant = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <div className="mx-auto max-w-[1440px] px-[clamp(16px,4vw,48px)] py-8">
      <nav className="text-bark-45 font-display mb-7 text-[11.5px] tracking-[0.12em]">
        <Link href="/" className="hover:text-bark">
          ᲛᲗᲐᲕᲐᲠᲘ
        </Link>
        {" / "}
        <span>{product.category}</span>
        {" / "}
        <span className="text-bark-70">{product.name}</span>
      </nav>

      <ProductDetail product={product} />

      <section className="mt-[clamp(56px,8vw,112px)]">
        <h2 className="mb-7 text-[clamp(22px,2.6vw,30px)] font-extrabold tracking-[-0.01em]">
          შეიძლება მოგეწონოთ
        </h2>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-[clamp(14px,2vw,26px)]">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
