import type { Metadata } from "next";
import { HOME_CRUMB } from "@/components/layout/Breadcrumb";
import { ProsePage, Section } from "@/components/layout/ProsePage";

export const metadata: Metadata = {
  title: "მოვლა და რეცხვა",
  description:
    "ხელნაკეთი ნაქსოვის მოვლა: ხელით რეცხვა ცივ წყალში, ბრტყლად გაშრობა, აპლიკაციის დაცვა.",
  alternates: { canonical: "/care" },
};

/** Consolidated from the per-product `details.care` lists already in the data. */
export default function CarePage() {
  return (
    <ProsePage
      caps="ᲓᲐᲮᲛᲐᲠᲔᲑᲐ"
      title="მოვლა და რეცხვა"
      intro="ყველაფერი ხელითაა ნაქსოვი და მოვლაც ხელით უნდა. სწორად გარეცხილი ნივთი წლობით ძლებს."
      breadcrumb={[HOME_CRUMB, { label: "ᲛᲝᲕᲚᲐ", name: "მოვლა" }]}
    >
      <Section heading="რეცხვა">
        <ul className="list-disc space-y-2 pl-5">
          <li>ხელით, ცივ წყალში.</li>
          <li>არ დაწნეხოთ — წყალი ხელით, ფრთხილად გამოწურეთ.</li>
          <li>ლაქა ჯობია ნესტიანი ტილოთი მოიწმინდოთ, ვიდრე მთელი ნივთი გარეცხოთ.</li>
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
          ვარსკვლავს, მზესუმზირას და დანარჩენ მოტივებს ცალკე ვქსოვთ და ზემოდან ვაკერებთ.
          უშუალოდ აპლიკაციაზე ნუ გააუთოებთ.
        </p>
      </Section>

      <Section heading="ბამბა და აკრილი">
        <p>
          ზაფხულის ბამბა პირველი რეცხვის მერე ოდნავ იკუმშება — ეს ნორმალურია. აკრილი
          ფორმას კარგად ინარჩუნებს, ოღონდ ცხელ წყალს ვერ იტანს.
        </p>
      </Section>
    </ProsePage>
  );
}
