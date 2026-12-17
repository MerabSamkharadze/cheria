import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Breadcrumb, HOME_CRUMB } from "@/components/layout/Breadcrumb";
import { getProduct } from "@/content/source";
import { getSql } from "@/lib/db";
import { YARNS, type YarnId } from "@/lib/yarn";

export const metadata: Metadata = {
  title: "შეკვეთა მიღებულია",
  // One person's order. `follow: false` as well as `noindex`: there is
  // nothing here worth crawling onward from, and the id in the URL is the
  // only thing protecting the row.
  robots: { index: false, follow: false },
};

type StoredItem = { slug: string; yarn: YarnId; qty: number };
type StoredCustomer = { name: string; contact: string; place: string; note?: string };
type StoredOrder = { id: string; created_at: string; items: StoredItem[]; customer: StoredCustomer };

/** Postgres raises on a malformed uuid, so the shape is checked before the query. */
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * The receipt.
 *
 * The heading is static and the order is streamed in under it: the page is
 * read once, immediately after a submit, and the shell should be on screen
 * before Postgres has answered. Reading `params` inside the suspended child
 * rather than in the page body is what keeps that shell out of the dynamic
 * part (ARCHITECTURE.md gotcha 2 and the Cache Components model).
 */
export default function ConfirmedPage({ params }: PageProps<"/order/confirmed/[id]">) {
  return (
    <main>
      <section className="border-rule bg-linen border-y">
        <div className="page-shell py-[clamp(28px,4vw,56px)]">
          <Breadcrumb
            items={[HOME_CRUMB, { label: "ᲨᲔᲙᲕᲔᲗᲐ", name: "შეკვეთა" }]}
            className="mb-5"
          />
          <p className="text-moss-deep mb-3 flex items-center gap-2 text-[14px] font-medium">
            <Check size={16} /> მიღებულია
          </p>
          <h1 className="text-[clamp(30px,4.6vw,58px)] leading-[1.05] font-extrabold tracking-[-0.02em]">
            გმადლობთ
          </h1>
          <p className="text-bark-70 mt-4 max-w-[54ch] text-[15.5px] leading-relaxed">
            შეკვეთა ჩვენთანაა. დაგიკავშირდებით იმ კონტაქტზე, რომელიც დატოვეთ — ფასსა და
            ვადას შევათანხმებთ და მერე დავიწყებთ ქსოვას.
          </p>
        </div>
      </section>

      <div className="page-shell max-w-[760px] py-[clamp(32px,5vw,64px)]">
        <Suspense fallback={<div aria-hidden="true" className="bg-linen h-48" />}>
          <OrderSummary params={params} />
        </Suspense>

        <Link
          href="/shop"
          className="hover-rule text-bark-70 hover:text-bark focus-visible:outline-marigold mt-9 flex w-fit items-center gap-1.5 text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          დაბრუნდით მაღაზიაში
          <ArrowRight size={14} className="nudge-e" />
        </Link>
      </div>
    </main>
  );
}

async function OrderSummary({ params }: { params: PageProps<"/order/confirmed/[id]">["params"] }) {
  const { id } = await params;
  if (!UUID.test(id)) notFound();

  const rows = (await getSql()`
    select id, created_at, items, customer from orders where id = ${id}
  `) as unknown as StoredOrder[];

  const order = rows[0];
  if (!order) notFound();

  return (
    <>
      <div className="border-rule-soft flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b pb-3">
        <h2 className="text-bark-45 font-display text-[11.5px] tracking-[0.15em]">ᲨᲔᲙᲕᲔᲗᲐ</h2>
        <p className="text-bark-45 font-mono text-[12px]">{order.id.slice(0, 8)}</p>
      </div>

      <ul className="divide-rule-soft divide-y">
        {order.items.map((item) => {
          const product = getProduct(item.slug);
          return (
            <li key={`${item.slug}:${item.yarn}`} className="flex items-baseline gap-3 py-3.5">
              <span className="flex-1 text-[14.5px] font-medium">
                {product?.name ?? item.slug}
              </span>
              <span className="text-bark-45 text-[13px]">{YARNS[item.yarn]?.name}</span>
              <span className="text-bark-70 shrink-0 text-right text-[13.5px] whitespace-nowrap tabular-nums">
                {item.qty} ცალი
              </span>
            </li>
          );
        })}
      </ul>

      <dl className="border-rule-soft text-bark-70 mt-7 grid gap-x-6 gap-y-2 border-t pt-5 text-[14px] sm:grid-cols-[auto_1fr]">
        <dt className="text-bark-45">სახელი</dt>
        <dd>{order.customer.name}</dd>
        <dt className="text-bark-45">კონტაქტი</dt>
        <dd>{order.customer.contact}</dd>
        <dt className="text-bark-45">ადგილი</dt>
        <dd>{order.customer.place}</dd>
        {order.customer.note ? (
          <>
            <dt className="text-bark-45">შენიშვნა</dt>
            <dd className="whitespace-pre-line">{order.customer.note}</dd>
          </>
        ) : null}
      </dl>
    </>
  );
}
