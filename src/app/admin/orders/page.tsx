import type { Metadata } from "next";
import { Suspense } from "react";
import { revalidatePath } from "next/cache";
import { cn } from "@/lib/cn";
import { getProduct } from "@/content/source";
import { listOrders, ORDER_STATUSES, setOrderStatus, type OrderRow, type OrderStatus } from "@/lib/orders";
import { YARNS } from "@/lib/yarn";

export const metadata: Metadata = {
  title: "შეკვეთები",
  robots: { index: false, follow: false },
};

/**
 * The admin list.
 *
 * Behind HTTP Basic auth in `src/proxy.ts` — this page shows customers'
 * names, phone numbers and addresses, which is the only personal data this
 * site holds, and the only page that displays it.
 *
 * It is a reading surface with one verb: move an order along. No search, no
 * filters, no export, no deleting — at this catalogue's rate the whole list
 * fits on a screen or two, and every control not built is a control that
 * cannot be pressed by accident on a phone. The Neon console remains the
 * place for anything this page refuses to do.
 */
export default function AdminOrdersPage() {
  return (
    <main className="page-shell max-w-[860px] py-[clamp(28px,4vw,56px)]">
      <h1 className="text-[clamp(26px,3.4vw,40px)] leading-[1.1] font-extrabold tracking-[-0.02em]">
        შეკვეთები
      </h1>
      <Suspense fallback={<p className="text-bark-45 mt-6 text-[14px]">იტვირთება…</p>}>
        <OrderList />
      </Suspense>
    </main>
  );
}

async function OrderList() {
  const orders = await listOrders();

  if (!orders.length) {
    return (
      <p className="text-bark-70 mt-6 text-[15.5px]">
        შეკვეთა ჯერ არ არის. როცა პირველი შემოვა, აქ გამოჩნდება.
      </p>
    );
  }

  return (
    <>
      <p className="text-bark-45 mt-2 text-[13.5px] tabular-nums">{orders.length} შეკვეთა</p>
      <ul className="mt-6 flex flex-col gap-4">
        {orders.map((order) => (
          <li key={order.id}>
            <OrderCard order={order} />
          </li>
        ))}
      </ul>
    </>
  );
}

const STATUS: Record<OrderStatus, { label: string; dot: string }> = {
  requested: { label: "ახალი", dot: "bg-marigold" },
  confirmed: { label: "დადასტურებული", dot: "bg-moss" },
  shipped: { label: "გაგზავნილი", dot: "bg-petrol" },
  cancelled: { label: "გაუქმებული", dot: "bg-bark-45" },
};

/**
 * Tbilisi, explicitly: the server runs in UTC and the one person reading
 * this does not. A stored timestamp formatted with a fixed zone and locale
 * is deterministic — unlike `new Date()`, which would break the build
 * (ARCHITECTURE.md gotcha 8).
 */
const when = new Intl.DateTimeFormat("ka-GE", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Tbilisi",
});

function OrderCard({ order }: { order: OrderRow }) {
  const status = STATUS[order.status] ?? STATUS.requested;

  return (
    <article className="border-rule bg-paper border p-[clamp(14px,2vw,20px)]">
      <div className="border-rule-soft flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b pb-3">
        <p className="flex items-center gap-2 text-[13.5px] font-medium">
          <span className={cn("size-1.5 shrink-0 rounded-full", status.dot)} />
          {status.label}
        </p>
        <p className="text-bark-45 text-[12.5px] tabular-nums">
          {when.format(new Date(order.created_at))} · {order.id.slice(0, 8)}
        </p>
      </div>

      <ul className="mt-3.5 flex flex-col gap-1.5">
        {order.items.map((item) => (
          <li key={`${item.slug}:${item.yarn}`} className="flex items-baseline gap-3 text-[14.5px]">
            <span className="flex-1 font-medium">{getProduct(item.slug)?.name ?? item.slug}</span>
            <span className="text-bark-45 text-[13px]">{YARNS[item.yarn]?.name ?? item.yarn}</span>
            <span className="text-bark-70 shrink-0 text-[13.5px] whitespace-nowrap tabular-nums">
              {item.qty} ცალი
            </span>
          </li>
        ))}
      </ul>

      <dl className="border-rule-soft text-bark-70 mt-3.5 grid gap-x-5 gap-y-1 border-t pt-3.5 text-[14px] sm:grid-cols-[auto_1fr]">
        <dt className="text-bark-45">სახელი</dt>
        <dd>{order.customer.name}</dd>
        <dt className="text-bark-45">კონტაქტი</dt>
        <dd className="font-medium">{order.customer.contact}</dd>
        <dt className="text-bark-45">ადგილი</dt>
        <dd>{order.customer.place}</dd>
        {order.customer.note ? (
          <>
            <dt className="text-bark-45">შენიშვნა</dt>
            <dd className="whitespace-pre-line">{order.customer.note}</dd>
          </>
        ) : null}
      </dl>

      <div className="mt-4 flex flex-wrap gap-2">
        {ORDER_STATUSES.filter((next) => next !== order.status).map((next) => (
          <form key={next} action={updateStatus}>
            <input type="hidden" name="id" value={order.id} />
            <input type="hidden" name="status" value={next} />
            <button
              type="submit"
              className="hover-ink border-rule hover:border-bark-45 focus-visible:outline-marigold cursor-pointer border px-3 py-1.5 text-[12.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 [--ink-color:var(--color-linen)]"
            >
              {STATUS[next].label}
            </button>
          </form>
        ))}
      </div>
    </article>
  );
}

/**
 * The one mutation. It posts to this same `/admin` URL, so `proxy.ts`
 * guards it exactly as it guards the page — a Server Action is not a side
 * door around the matcher.
 */
async function updateStatus(formData: FormData) {
  "use server";
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "") as OrderStatus;
  await setOrderStatus(id, status);
  revalidatePath("/admin/orders");
}
