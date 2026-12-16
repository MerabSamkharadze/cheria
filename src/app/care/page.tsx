import type { Metadata } from "next";
import { ProsePage, Section } from "@/components/layout/ProsePage";

export const metadata: Metadata = {
  title: "მოვლა და რეცხვა — ჩერია ფოტინე",
  description:
    "ხელნაკეთი ნაქსოვის მოვლა: ხელით რეცხვა ცივ წყალში, ბრტყლად გაშრობა, აპლიკაციის დაცვა.",
};

/** Consolidated from the per-product `details.care` lists already in the data. */
export default function CarePage() {
  return (
    <ProsePage
      caps="ᲓᲐᲮᲛᲐᲠᲔᲑᲐ"
      title="მოვლა და რეცხვა"
      intro="ყველაფერი ხელით არის ნაქსოვი და ხელითვე უნდა მოვლა. სწორად გარეცხილი ნივთი წლებს ძლებს."
      breadcrumb={[{ label: "ᲛᲗᲐᲕᲐᲠᲘ", href: "/" }, { label: "ᲛᲝᲕᲚᲐ" }]}
    >
      <Section heading="რეცხვა">
        <ul className="list-disc space-y-2 pl-5">
          <li>ხელით, ცივ წყალში.</li>
          <li>არ დაწნეხოთ — წყალი ხელით, ფრთხილად გამოწურეთ.</li>
          <li>ლაქა ჯობია მოიწმინდოთ ნესტიანი ტილოთი, ვიდრე მთელი ნივთი გარეცხოთ.</li>
        </ul>
      </Section>

      <Section heading="გაშრობა">
        <ul className="list-disc space-y-2 pl-5">
          <li>გაშალეთ ბრტყლად და ასე გააშრეთ — ჩამოკიდებული ნივთი იწელება.</li>
          <li>ჩრდილში, არა პირდაპირ მზეზე.</li>
          <li>არ გააშროთ რადიატორზე.</li>
        </ul>
      </Section>

      <Section heading="აპლიკაციები">
        <p>
          ვარსკვლავი, მზესუმზირა და დანარჩენი მოტივები ცალკე იქსოვება და ზემოდან ეკერება.
          არ გააუთოთ უშუალოდ აპლიკაციაზე.
        </p>
      </Section>

      <Section heading="ბამბა და აკრილი">
        <p>
          ზაფხულის ბამბის ნივთები პირველი რეცხვის შემდეგ ოდნავ იკუმშება — ეს ნორმალურია.
          აკრილი ფორმას ინარჩუნებს, ოღონდ მაღალ ტემპერატურას ვერ იტანს.
        </p>
      </Section>
    </ProsePage>
  );
}
