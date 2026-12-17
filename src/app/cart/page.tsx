import type { Metadata } from "next";
import { Suspense } from "react";
import { CartPageBody } from "@/components/commerce/cart/CartPageBody";
import { Breadcrumb, HOME_CRUMB } from "@/components/layout/Breadcrumb";

export const metadata: Metadata = {
  title: "კალათა",
  description: "შეკვეთის სია — ნივთები, ფერები და რაოდენობა, პირად შეტყობინებაში გასაგზავნად.",
  // A cart is one visitor's list, never a search result. The page under this
  // is browser-only anyway, so an indexed copy would be an empty one.
  robots: { index: false, follow: true },
};

/**
 * The static half of `/cart`: the heading and the one paragraph that says
 * what the button does. The list itself is browser-only — see `CartPageBody`.
 */
export default function CartPage() {
  return (
    <main>
      <section className="border-rule bg-linen border-y">
        <div className="page-shell py-[clamp(28px,4vw,56px)]">
          <Breadcrumb
            items={[HOME_CRUMB, { label: "ᲙᲐᲚᲐᲗᲐ", name: "კალათა" }]}
            className="mb-5"
          />
          <h1 className="text-[clamp(30px,4.6vw,58px)] leading-[1.05] font-extrabold tracking-[-0.02em]">
            კალათა
          </h1>
          <p className="text-bark-70 mt-4 max-w-[54ch] text-[15.5px] leading-relaxed">
            შეკვეთას პირად შეტყობინებაში ვიღებთ. ღილაკს დააჭერთ, სია დაგიკოპირდებათ და
            მიმოწერა გაიხსნება — ჩასვით და გამოგვიგზავნეთ.
          </p>
        </div>
      </section>

      <div className="page-shell max-w-[760px] py-[clamp(32px,5vw,64px)]">
        <Suspense fallback={<CartSkeleton />}>
          <CartPageBody />
        </Suspense>
      </div>
    </main>
  );
}

/** Two rows at the real row height, so the list does not jump in under it. */
function CartSkeleton() {
  return (
    <div aria-hidden="true" className="divide-rule-soft divide-y">
      {[0, 1].map((row) => (
        <div key={row} className="flex gap-3.5 py-4 first:pt-0">
          <div className="bg-linen aspect-product w-[68px] shrink-0" />
          <div className="flex-1 pt-1">
            <div className="bg-linen h-3.5 w-1/2" />
            <div className="bg-linen mt-2.5 h-3 w-24" />
            <div className="bg-rule-soft mt-4 h-8 w-[104px]" />
          </div>
        </div>
      ))}
    </div>
  );
}
