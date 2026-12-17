import type { Metadata } from "next";
import { HOME_CRUMB } from "@/components/layout/Breadcrumb";
import { ProsePage, Section } from "@/components/layout/ProsePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "მიწოდება და ვადები",
  description:
    "ყოველი ნივთი შეკვეთით იქსოვება. ვაგზავნით საქართველოში, ევროპასა და აშშ-ში. შესაძენად მოგვწერეთ პირად შეტყობინებაში.",
  alternates: { canonical: "/shipping" },
};

/**
 * Every statement here is already true somewhere in the catalogue data
 * (`details.shipping` and `leadTime`). Nothing about cost or courier is
 * claimed, because nobody has told us — the same rule that keeps prices out.
 *
 * The two questions PROJECT.md records from the brand's own comment threads
 * are „ფასი?" and whether she ships abroad. One of them has no answer yet;
 * this page is the whole answer to the other, which is why its content is an
 * array rather than prose: the same strings are rendered below and handed to
 * `faqSchema`, so the marked-up answer and the visible answer cannot drift
 * apart. Markup that disagrees with the page is worse than none.
 */
const FAQ = [
  {
    q: "რამდენ ხანში მზადდება",
    a: [
      "რა ნივთიცაა, იმაზეა დამოკიდებული. ხელთათმნები ყველაზე მალე — 5–7 სამუშაო დღე; ქუდი 7–10; სრული ნაკრები 10–16, რადგან თითოეულს ცალკე ვქსოვთ.",
      "ზუსტი ვადა ყოველთვის წერია თვითონ ნივთის გვერდზე, ფერების ქვემოთ.",
    ],
  },
  {
    q: "სად ვაგზავნით",
    a: [
      "საქართველოში, ევროპასა და აშშ-ში.",
      "ფასსა და ვადას შეკვეთისას ერთად დავაზუსტებთ — სად იგზავნება, იმაზეა დამოკიდებული.",
    ],
  },
  {
    // The brand's own pinned post carries exactly this title.
    q: "რა ეტაპებს გადის შეკვეთა თქვენამდე",
    a: [
      "შესაძენად მოგვწერეთ პირად შეტყობინებაში — @cheria_fotine. მიუთითეთ ნივთი და ფერი, დანარჩენს ერთად დავაზუსტებთ.",
    ],
    /**
     * The one answer carrying a handle. It is stored inside the sentence and
     * split out at render time rather than assembled from two halves: a
     * schema.org `Answer.text` is text, and `@cheria_fotine` is Latin, so
     * splitting on it touches no Georgian morphology — which is the only
     * thing VOICE.md's concatenation rule is about.
     */
    handle: "@cheria_fotine",
  },
];

export default function ShippingPage() {
  return (
    <ProsePage
      caps="ᲓᲐᲮᲛᲐᲠᲔᲑᲐ"
      title="მიწოდება და ვადები"
      intro="არაფერი გვაქვს წინასწარ მოქსოვილი. ყველაფერი შეკვეთის მერე იწყება, თქვენს ფერში — ამიტომ გვჭირდება რამდენიმე დღე."
      breadcrumb={[HOME_CRUMB, { label: "ᲛᲘᲬᲝᲓᲔᲑᲐ", name: "მიწოდება" }]}
    >
      {FAQ.map(({ q, a, handle }) => (
        <Section key={q} heading={q}>
          {a.map((paragraph) => (
            <p key={paragraph}>
              {handle && paragraph.includes(handle)
                ? withHandle(paragraph, handle)
                : paragraph}
            </p>
          ))}
        </Section>
      ))}

      <JsonLd
        data={faqSchema(
          "/shipping",
          FAQ.map(({ q, a }) => ({ q, a: a.join(" ") })),
        )}
      />
    </ProsePage>
  );
}

/**
 * The handle, linked, with the sentence around it left exactly as written.
 * `lang="en"` for the same reason it is everywhere else: a screen reader
 * must not read a Latin handle with Georgian phonetics (VOICE.md).
 */
function withHandle(paragraph: string, handle: string) {
  const [before, after] = paragraph.split(handle);
  return (
    <>
      {before}
      <a
        href="https://www.instagram.com/cheria_fotine/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-bark underline underline-offset-4"
      >
        <span lang="en">{handle}</span>
      </a>
      {after}
    </>
  );
}
