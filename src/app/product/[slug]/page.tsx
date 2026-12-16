import { notFound } from "next/navigation";
import { getCategoryById, getProduct, getProducts, getRelatedProducts } from "@/content/source";
import { ProductDetail } from "@/components/commerce/ProductDetail";
import { ProductGrid } from "@/components/commerce/ProductGrid";
import { Breadcrumb } from "@/components/layout/Breadcrumb";

// Every slug is prerendered by generateStaticParams, so there is no shell to
// stream ahead of the params read — opt out of the instant shell instead of
// wrapping the whole page in a Suspense boundary that would never show.
export const instant = false;

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategoryById(product.categoryId);
  const related = getRelatedProducts(product.slug);

  return (
    <main className="page-shell py-8">
      <Breadcrumb
        className="mb-7"
        items={[
          { label: "ᲛᲗᲐᲕᲐᲠᲘ", href: "/" },
          { label: "ᲛᲐᲦᲐᲖᲘᲐ", href: "/shop" },
          { label: category.nameCaps, href: `/shop/${category.slug}` },
          { label: product.name },
        ]}
      />

      <ProductDetail product={product} />

      <section className="mt-[clamp(56px,8vw,112px)]">
        <h2 className="mb-7 text-[clamp(22px,2.6vw,30px)] font-extrabold tracking-[-0.01em]">
          შეიძლება მოგეწონოთ
        </h2>
        <ProductGrid products={related} />
      </section>
    </main>
  );
}
