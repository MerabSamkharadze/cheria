import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategoryById, getProduct, getProducts, getRelatedProducts } from "@/content/source";
import { ProductDetail } from "@/components/commerce/ProductDetail";
import { ProductGrid } from "@/components/commerce/ProductGrid";
import { Breadcrumb, HOME_CRUMB, SHOP_CRUMB } from "@/components/layout/Breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { productSchema } from "@/lib/schema";

// Every slug is prerendered by generateStaticParams, so there is no shell to
// stream ahead of the params read — opt out of the instant shell instead of
// wrapping the whole page in a Suspense boundary that would never show.
export const instant = false;

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

/**
 * Product pages had no metadata of their own, so all eight shared the site
 * title. This is the page a reel actually links to, which makes it the one
 * that most needed its own words.
 *
 * The photographs are 1200×1500 (CONTENT.md fixes that), i.e. 4:5 — valid for
 * a share card, though Facebook and X will centre-crop it to a strip.
 */
export async function generateMetadata({
  params,
}: PageProps<"/product/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  const hero = product.images[0];
  return {
    title: product.name,
    description: product.blurb,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.blurb,
      images: [{ url: hero.src, width: 1200, height: 1500, alt: hero.alt }],
    },
  };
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
          HOME_CRUMB,
          SHOP_CRUMB,
          { label: category.nameCaps, name: category.name, href: `/shop/${category.slug}` },
          { label: product.name },
        ]}
      />

      <ProductDetail product={product} />

      <section className="reveal mt-[clamp(56px,8vw,112px)]">
        <h2 className="mb-7 text-[clamp(22px,2.6vw,30px)] font-extrabold tracking-[-0.01em]">
          ესეც მოგეწონებათ
        </h2>
        <ProductGrid products={related} />
      </section>

      {/* The piece itself. No `offers`, and schema.ts says at length why:
          an Offer must carry a price, the brand has never published one, and
          a number invented for a rich result is the exact claim VOICE.md
          exists to stop. */}
      <JsonLd data={productSchema(product, category)} />
    </main>
  );
}
