import type { Collection, CollectionId } from "../types";

/**
 * The motif/season axis — /collections/<slug>.
 *
 * The dossier's own recommendation was to name things, because
 * "სახელი ქმნის კოლექციას, კოლექცია კი — განმეორებით ყიდვას". The ten motif
 * collections take their membership from Product.motifIds, so tagging a
 * product once puts it in the right collection automatically; the three
 * curated edits use Product.collectionIds instead.
 *
 * Every id here must have a glyph in Motif.tsx (the motif ones) — that is
 * what the dev assertion in source.ts checks.
 */
export const COLLECTIONS: Record<CollectionId, Collection> = {
  star: {
    id: "star",
    slug: "star",
    kind: "motif",
    name: "ვარსკვლავი",
    nameCaps: "ᲕᲐᲠᲡᲙᲕᲚᲐᲕᲘ",
    intro:
      "ბრენდის ხელმოწერა. ვარსკვლავი ცალკე იქსოვება და ხელით ეკერება — ბალაკლავაზე, ქუდზე, ხელთათმანზე.",
    yarn: "petrol",
    motif: "star",
    heroProduct: "star-hat",
    order: 1,
  },
  sunflower: {
    id: "sunflower",
    slug: "sunflower",
    kind: "motif",
    name: "მზესუმზირა",
    nameCaps: "ᲛᲖᲔᲡᲣᲛᲖᲘᲠᲐ",
    intro:
      "მზესუმზირის სერია, რომლითაც ჩერიამ თავისი ხმა იპოვა. გული ცალკე ფერის ძაფით იქსოვება და ზემოდან ეკერება.",
    yarn: "marigold",
    motif: "sunflower",
    heroProduct: "sunflower-set",
    order: 2,
  },
  daisy: {
    id: "daisy",
    slug: "daisy",
    kind: "motif",
    name: "გვირილა",
    nameCaps: "ᲒᲕᲘᲠᲘᲚᲐ",
    intro: "გვირილის ფურცლები ფაფუკ ცისფერსა და ეკრიუზე — ყველაზე ნაზი სერია.",
    yarn: "powder",
    motif: "daisy",
    order: 3,
  },
  heart: {
    id: "heart",
    slug: "heart",
    kind: "motif",
    name: "გული",
    nameCaps: "ᲒᲣᲚᲘ",
    intro: "გულიანი ბალაკლავები და აქსესუარები — ყველაზე ხშირად საჩუქრად იკვეთება.",
    yarn: "wine",
    motif: "heart",
    order: 4,
  },
  snowflake: {
    id: "snowflake",
    slug: "snowflake",
    kind: "motif",
    name: "ფიფქი",
    nameCaps: "ᲤᲘᲤᲥᲘ",
    intro: "ფიფქის მოტივი ზამთრის კომპლექტებზე — ნავთისფერსა და ფაფუკ ცისფერზე.",
    yarn: "powder",
    motif: "snowflake",
    order: 5,
  },
  "granny-square": {
    id: "granny-square",
    slug: "granny-square",
    kind: "motif",
    name: "გრანი-კვადრატი",
    nameCaps: "ᲒᲠᲐᲜᲘ-ᲙᲕᲐᲓᲠᲐᲢᲘ",
    intro:
      "კროშეს კლასიკა — კვადრატი, რომელიც ცენტრიდან, რიგ-რიგობით იქსოვება. ჯემპრები, შარფები და ქუდები ამ ერთი ფორმისგან აიწყობა.",
    yarn: "rust",
    motif: "granny-square",
    heroProduct: "star-hat",
    order: 6,
  },
  starfish: {
    id: "starfish",
    slug: "starfish",
    kind: "motif",
    name: "ზღვის ვარსკვლავი",
    nameCaps: "ᲖᲦᲕᲘᲡ ᲕᲐᲠᲡᲙᲕᲚᲐᲕᲘ",
    intro:
      "ზაფხულის ბამბა — ბერეტი, ბადისებრი ჩანთა და ტოპი ზღვის ვარსკვლავის აპლიკაციით.",
    yarn: "ecru",
    motif: "starfish",
    heroProduct: "starfish-set",
    order: 7,
  },
  leaf: {
    id: "leaf",
    slug: "leaf",
    kind: "motif",
    name: "ფოთოლი",
    nameCaps: "ᲤᲝᲗᲝᲚᲘ",
    intro: "შემოდგომის ფოთლები ზეთისხილისფერსა და ჟანგისფერზე.",
    yarn: "moss",
    motif: "leaf",
    order: 8,
  },
  fox: {
    id: "fox",
    slug: "fox",
    kind: "motif",
    name: "მელია",
    nameCaps: "ᲛᲔᲚᲘᲐ",
    intro: "მელიის ქუდები და აქსესუარები — ბავშვების ფავორიტი.",
    yarn: "rust",
    motif: "fox",
    order: 9,
  },
  lily: {
    id: "lily",
    slug: "lily",
    kind: "motif",
    name: "ლილია",
    nameCaps: "ᲚᲘᲚᲘᲐ",
    intro: "ყვავილის ფორმის ჩანთები — ხუთფურცლიანი ლილია, რომელიც ჩანთაა.",
    yarn: "bubblegum",
    motif: "lily",
    heroProduct: "flower-bag",
    order: 10,
  },
  "winter-2026": {
    id: "winter-2026",
    slug: "winter-2026",
    kind: "season",
    name: "ზამთრის კოლექცია",
    nameCaps: "ᲖᲐᲛᲗᲠᲘᲡ ᲙᲝᲚᲔᲥᲪᲘᲐ",
    intro:
      "2026 წლის ზამთრის ნივთები — ბალაკლავები, ყურებიანი ქუდები და სქელი კომპლექტები.",
    yarn: "petrol",
    motif: "snowflake",
    heroProduct: "sunflower-set",
    order: 11,
  },
  gifts: {
    id: "gifts",
    slug: "gifts",
    kind: "edit",
    name: "საჩუქრები",
    nameCaps: "ᲡᲐᲩᲣᲥᲠᲔᲑᲘ",
    intro:
      "შეფუთვა კრაფტში, ჯუთის თასმითა და ეტიკეტით. ეს ნივთები ყველაზე ხშირად სწორედ საჩუქრად იკვეთება.",
    yarn: "marigold",
    motif: "heart",
    heroProduct: "sunflower-set",
    order: 12,
  },
  kids: {
    id: "kids",
    slug: "kids",
    kind: "edit",
    name: "ბავშვებს",
    nameCaps: "ᲑᲐᲕᲨᲕᲔᲑᲡ",
    intro:
      "იგივე მოდელები პატარა ზომებში — ბალაკლავები, ქუდები და ხელთათმნები.",
    yarn: "fuchsia",
    motif: "fox",
    order: 13,
  },
};
