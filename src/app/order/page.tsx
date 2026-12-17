import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderForm } from "@/components/commerce/order/OrderForm";
import { Breadcrumb, HOME_CRUMB } from "@/components/layout/Breadcrumb";

export const metadata: Metadata = {
  title: "შეკვეთა",
  description: "შეკვეთის ფორმა — ნივთები, ფერები და საკონტაქტო ინფორმაცია.",
  // A form that needs a cart is empty for everyone arriving from a search.
  robots: { index: false, follow: true },
};

/**
 * **Not linked from anywhere yet, and that is deliberate.**
 *
 * The form works and the endpoint stores what it sends, but `notifyOrder`
 * is still empty — nobody is told an order arrived. An order sitting unseen
 * in a table is worse than a DM she will certainly read, so until that
 * function has a channel in it the site keeps leading with the DM and this
 * page stays reachable only by typing the URL. Wiring the notification and
 * linking this page are one edit, not two.
 */
export default function OrderPage() {
  return (
    <main>
      <section className="border-rule bg-linen border-y">
        <div className="page-shell py-[clamp(28px,4vw,56px)]">
          <Breadcrumb
            items={[
              HOME_CRUMB,
              { label: "ᲙᲐᲚᲐᲗᲐ", name: "კალათა", href: "/cart" },
              { label: "ᲨᲔᲙᲕᲔᲗᲐ", name: "შეკვეთა" },
            ]}
            className="mb-5"
          />
          <h1 className="text-[clamp(30px,4.6vw,58px)] leading-[1.05] font-extrabold tracking-[-0.02em]">
            შეკვეთა
          </h1>
          <p className="text-bark-70 mt-4 max-w-[54ch] text-[15.5px] leading-relaxed">
            დატოვეთ სახელი და კონტაქტი — დაგიკავშირდებით, ფასსა და ვადას შევათანხმებთ
            და მერე დავიწყებთ ქსოვას.
          </p>
        </div>
      </section>

      <div className="page-shell max-w-[760px] py-[clamp(32px,5vw,64px)]">
        <Suspense fallback={<FormSkeleton />}>
          <OrderForm />
        </Suspense>
      </div>
    </main>
  );
}

function FormSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="divide-rule-soft divide-y">
        <div className="flex gap-3.5 py-4 first:pt-0">
          <div className="bg-linen aspect-product w-[68px] shrink-0" />
          <div className="flex-1 pt-1">
            <div className="bg-linen h-3.5 w-1/2" />
            <div className="bg-linen mt-2.5 h-3 w-24" />
          </div>
        </div>
      </div>
      <div className="border-rule bg-linen mt-7 h-[340px] border" />
    </div>
  );
}
