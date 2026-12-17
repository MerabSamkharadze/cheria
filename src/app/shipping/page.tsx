import type { Metadata } from "next";
import { ProsePage, Section } from "@/components/layout/ProsePage";

export const metadata: Metadata = {
  title: "მიწოდება და ვადები",
  description:
    "ყოველი ნივთი შეკვეთით იქსოვება. ვაგზავნით საქართველოში, ევროპასა და აშშ-ში. შესაძენად მოგვწერეთ პირად შეტყობინებაში.",
};

/**
 * Every statement here is already true somewhere in the catalogue data
 * (`details.shipping` and `leadTime`). Nothing about cost or courier is
 * claimed, because nobody has told us — the same rule that keeps prices out.
 */
export default function ShippingPage() {
  return (
    <ProsePage
      caps="ᲓᲐᲮᲛᲐᲠᲔᲑᲐ"
      title="მიწოდება და ვადები"
      intro="ჩვენ არ გვაქვს საწყობი. ყოველი შეკვეთა ცალკე იქსოვება თქვენთვის არჩეულ ფერში — ამიტომაც გვჭირდება რამდენიმე დღე."
      breadcrumb={[{ label: "ᲛᲗᲐᲕᲐᲠᲘ", href: "/" }, { label: "ᲛᲘᲬᲝᲓᲔᲑᲐ" }]}
    >
      <Section heading="რამდენ ხანში მზადდება">
        <p>
          ვადა ნივთზეა დამოკიდებული. ხელთათმნები ყველაზე სწრაფად — 5–7 სამუშაო დღეში;
          ქუდი 7–10 დღეში; სრული ნაკრები 10–16 დღეში, რადგან თითოეული ნივთი ცალ-ცალკე
          იქსოვება.
        </p>
        <p>
          ზუსტი ვადა ყოველთვის წერია თვითონ ნივთის გვერდზე, ფერის არჩევანის ქვემოთ.
        </p>
      </Section>

      <Section heading="სად ვაგზავნით">
        <p>საქართველოში, ევროპასა და აშშ-ში.</p>
        <p>
          მიწოდების ღირებულებას და ვადას ვაზუსტებთ შეკვეთისას, მიმართულების მიხედვით.
        </p>
      </Section>

      {/* The brand's own pinned post carries exactly this title. */}
      <Section heading="რა ეტაპებს გადის შეკვეთა თქვენამდე">
        <p>
          შესაძენად მოგვწერეთ პირად შეტყობინებაში —{" "}
          <a
            href="https://www.instagram.com/cheria_fotine/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-bark underline underline-offset-4"
          >
            <span lang="en">@cheria_fotine</span>
          </a>
          . მიუთითეთ ნივთი და ფერი, დანარჩენს ერთად დავაზუსტებთ.
        </p>
      </Section>
    </ProsePage>
  );
}
