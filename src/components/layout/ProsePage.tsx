import { Breadcrumb, type Crumb } from "./Breadcrumb";

export function ProsePage({
  title,
  caps,
  intro,
  breadcrumb,
  children,
}: {
  title: string;
  caps: string;
  intro: string;
  breadcrumb: Crumb[];
  children: React.ReactNode;
}) {
  return (
    <main>
      <section className="border-rule bg-linen border-y">
        <div className="page-shell py-[clamp(28px,4vw,56px)]">
          <Breadcrumb items={breadcrumb} className="mb-5" />
          <p className="text-bark-45 font-display mb-2.5 text-[11.5px] tracking-[0.15em]">{caps}</p>
          <h1 className="text-[clamp(30px,4.6vw,58px)] leading-[1.05] font-extrabold tracking-[-0.02em]">
            {title}
          </h1>
          <p className="text-bark-70 mt-4 max-w-[54ch] text-[15.5px] leading-relaxed">{intro}</p>
        </div>
      </section>
      <div className="page-shell max-w-[68ch] py-[clamp(32px,5vw,64px)]">{children}</div>
    </main>
  );
}

export function Section({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="border-rule-soft mt-9 border-t pt-7 first:mt-0 first:border-0 first:pt-0">
      <h2 className="mb-3 text-[19px] font-extrabold tracking-[-0.01em]">{heading}</h2>
      <div className="text-bark-70 flex flex-col gap-3 text-[15.5px] leading-relaxed">{children}</div>
    </section>
  );
}
