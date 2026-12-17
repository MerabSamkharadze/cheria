import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Breadcrumb, HOME_CRUMB } from "@/components/layout/Breadcrumb";
import { PastedPhoto } from "@/components/editorial/PastedPhoto";
import { Motif } from "@/components/texture/Motif";

export const metadata: Metadata = {
  title: "ჩვენ შესახებ",
  description:
    "ჩერია ფოტინე — ხელნაკეთი კროშეს ბრენდი თბილისიდან. როგორ დაიწყო, როგორ იქსოვება და როგორ მოდის ნივთი თქვენამდე.",
  alternates: { canonical: "/about" },
};

/**
 * The page the site was missing.
 *
 * PROJECT.md's whole diagnosis is that the brand's strongest asset is a
 * person — "სხვები პროდუქტს აჩვენებენ, ჩერია კი პროდუქტს თამაშობს" — and
 * until now that person appeared nowhere on the site. A visitor arriving from
 * a reel had no way to learn that anyone made this.
 *
 * Sourcing rule, the same one VOICE.md sets for every other string: every
 * sentence here is traceable to the Instagram dossier in docs/research or to
 * the catalogue itself. The quotes are captions transcribed verbatim as text,
 * not read off a video frame.
 *
 * Two things this page deliberately does NOT do:
 *
 *   - It never captions a photograph as "this is Fotine". CONTENT.md says the
 *     frames show her modelling, but the dossier counts "სულ მცირე სამი
 *     სხვადასხვა მოდელი" in the feed, and a face is not something to
 *     misattribute on a guess. The alt text says "მოდელი", as the catalogue
 *     already does everywhere else.
 *   - It gives no founding date for the brand, only for the first post. Those
 *     are different facts and only one of them is known.
 */

/** Verbatim, from @cheria_fotine. Do not paraphrase these into better Georgian. */
const CAPTIONS = [
  "ჩვენი სილამაზეები",
  "რა ეტაპებს გადის შეკვეთა თქვენამდე",
  "გადმოდი ჩვენს გვერდზე და ნახეთ რა პინტერესტული ნივთები გვაქვს",
];

export default function AboutPage() {
  return (
    <main>
      {/* ── opening ───────────────────────────────────────────────────
          The editorial split the home page uses, mirrored: type on the
          left, the photograph pasted beside it. */}
      <section className="paper-grain grain-strong border-rule overflow-x-clip border-b">
        <div className="page-shell py-[clamp(28px,4vw,56px)]">
          <Breadcrumb
            className="mb-7"
            items={[HOME_CRUMB, { label: "ᲩᲕᲔᲜ ᲨᲔᲡᲐᲮᲔᲑ", name: "ჩვენ შესახებ" }]}
          />

          <div className="grid items-center gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.78fr)]">
            <div>
              <p className="font-display text-bark-45 mb-5 flex items-center gap-3 text-[11.5px] tracking-[0.15em] [font-stretch:62.5%]">
                ᲩᲕᲔᲜ ᲨᲔᲡᲐᲮᲔᲑ
                <Motif id="daisy" size={16} className="text-marigold" />
              </p>

              <h1 className="lg:max-w-[13ch] text-[clamp(34px,5.6vw,76px)] leading-[0.98] font-extrabold tracking-[-0.03em]">
                ყველაფერი ერთი გორგალით დაიწყო
              </h1>

              <p className="text-bark-70 mt-6 max-w-[46ch] text-[16.5px] leading-relaxed">
                ჩერია ფოტინე ხელნაკეთი კროშეა, თბილისიდან. ყველაფერს ხელით ვქსოვთ და
                ყოველი ნივთი შეკვეთის მერე იწყება — ამიტომ ორი ერთნაირი არასდროს
                გამოდის.
              </p>
            </div>

            <div className="relative pb-[56px]">
              <PastedPhoto
                src="/products/sunflower-set/5.jpg"
                alt="მოდელი ნაქსოვ ქუდში, ზეთისხილისფერ ფონზე"
                sizes="(max-width: 1024px) 86vw, 38vw"
                priority
                className="ml-auto w-[82%]"
                frameClassName="aspect-[4/5]"
              />
              <PastedPhoto
                src="/products/granny-cardigan/1.jpg"
                alt="მრავალფერი გრანი-კვადრატების ჟაკეტი, ტყეში"
                sizes="(max-width: 1024px) 38vw, 18vw"
                tilt
                index="01"
                caption="გრანი-კვადრატების ჟაკეტი"
                className="absolute bottom-0 left-0 w-[44%]"
                frameClassName="aspect-square"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── the story ─────────────────────────────────────────────────── */}
      <div className="page-shell grid gap-x-16 gap-y-12 py-[clamp(40px,6vw,88px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.52fr)]">
        <div className="max-w-[62ch]">
          <Block heading="დასაწყისი">
            <p>
              პირველი ნივთი, რომელიც ჩერიამ გამოაქვეყნა, ნაქსოვი დათუნია იყო — 2025 წლის
              იანვარი, თბილისის ქუჩებში გადაღებული. მერე რვა თვის სიჩუმე.
            </p>
            <p>
              შემოდგომაზე სულ სხვა ნივთებით დაბრუნდა: გრანი-კვადრატების ჯემპრები და
              კარდიგანები, ტყეში გადაღებული. ზამთარში კი ბალაკლავები და მზესუმზირები — სწორედ
              მაშინ იპოვა ჩერიამ თავისი ხმა.
            </p>
          </Block>

          <Block heading="როგორ იქსოვება">
            <p>
              საწყობი არ გვაქვს. რასაც შეუკვეთავთ, იმას თავიდან ვქსოვთ, თქვენს ფერში.
            </p>
            <p>
              ვარსკვლავს, მზესუმზირას და დანარჩენ მოტივებს ცალკე ვქსოვთ და ზემოდან
              ვაკერებთ. ამიტომ არცერთი ვარსკვლავი არ ჰგავს მეორეს.
            </p>
            <p>
              ხელთათმნები ყველაზე მალე მზადდება, გრანი-კვადრატების ჟაკეტი — ყველაზე დიდხანს.
              ზუსტი ვადა ყოველთვის წერია თვითონ ნივთის გვერდზე.
            </p>
          </Block>

          <Block heading="შეფუთვა">
            <p>
              კრაფტის ქაღალდი, ჯუთის თასმა და ეტიკეტი. ეს ნივთები ყველაზე ხშირად საჩუქრად
              მიდის და შეფუთვაც სწორედ ამისთვისაა.
            </p>
          </Block>

          <Block heading="ძაფი და ქსოვა">
            <p>
              ჩერია ტუტორიალებს აკეთებს{" "}
              <a
                href="https://www.instagram.com/feradistore/"
                target="_blank"
                rel="noopener noreferrer"
                lang="en"
                className="text-bark underline underline-offset-4"
              >
                @feradistore
              </a>
              -სთვის — ეს თბილისის ძაფისა და მძივების მაღაზიაა. ვინც თვითონ ქსოვს, იმავე
              ძაფებს იქ იპოვის.
            </p>
          </Block>

          <Block heading="სად ვართ">
            <p>
              თბილისი. ყველაფერი აქ იქსოვება, ხელით. ვაგზავნით საქართველოში, ევროპასა და
              აშშ-ში.
            </p>
          </Block>
        </div>

        {/* ── her own words ───────────────────────────────────────────
            Captions, quoted rather than rewritten. The site speaks in her
            register everywhere else; this is the register itself. */}
        <aside className="lg:sticky lg:top-[84px] lg:self-start">
          <div className="border-rule bg-linen paper-grain grain-soft border p-7">
            <p className="font-display text-bark-45 mb-5 text-[11.5px] tracking-[0.15em] [font-stretch:62.5%]">
              ᲤᲝᲢᲘᲜᲔᲡ ᲡᲘᲢᲧᲕᲔᲑᲘᲗ
            </p>
            <ul className="flex flex-col gap-5">
              {CAPTIONS.map((c) => (
                <li key={c}>
                  <blockquote className="text-[17px] leading-snug font-medium tracking-[-0.01em]">
                    „{c}“
                  </blockquote>
                </li>
              ))}
            </ul>
            <p className="border-rule-soft text-bark-45 mt-6 border-t pt-4 text-[12.5px]">
              ინსტაგრამის პოსტებიდან ·{" "}
              <a
                href="https://www.instagram.com/cheria_fotine/"
                target="_blank"
                rel="noopener noreferrer"
                lang="en"
                className="underline underline-offset-4"
              >
                @cheria_fotine
              </a>
            </p>
          </div>
        </aside>
      </div>

      {/* ── close ─────────────────────────────────────────────────────── */}
      <section className="border-rule bg-paper border-t">
        <div className="page-shell flex flex-wrap items-center justify-between gap-6 py-[clamp(32px,4.5vw,64px)]">
          <p className="max-w-[26ch] text-[clamp(20px,2.6vw,32px)] leading-snug font-extrabold tracking-[-0.015em]">
            შესაძენად მოგვწერეთ პირად შეტყობინებაში
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="hover-ink bg-bark text-sand inline-flex items-center gap-2 px-7 py-3.5 text-[14.5px] font-medium"
            >
              ნახეთ ყველა <ArrowRight size={16} className="nudge-e" />
            </Link>
            <a
              href="https://www.instagram.com/cheria_fotine/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover-ink border-bark inline-flex items-center gap-2 border px-7 py-3.5 text-[14.5px] font-medium [--ink-color:var(--color-rule)]"
            >
              მოგვწერეთ <ArrowUpRight size={16} className="nudge-ne" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

/** Same rhythm as ProsePage's `Section`, but this page is two columns and
 *  cannot use ProsePage, which is a single text measure with no room for a
 *  photograph. */
function Block({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="border-rule-soft mt-9 border-t pt-7 first:mt-0 first:border-0 first:pt-0">
      <h2 className="mb-3 text-[19px] font-extrabold tracking-[-0.01em]">{heading}</h2>
      <div className="text-bark-70 flex flex-col gap-3 text-[15.5px] leading-relaxed">
        {children}
      </div>
    </section>
  );
}
