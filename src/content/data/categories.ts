import type { Category, CategoryId } from "../types";

/**
 * The type axis — /shop/<slug>.
 *
 * Keyed by id rather than listed as an array so that forgetting a CategoryId
 * is a compile error instead of a runtime `undefined` on a live page.
 * `intro` copy is drawn from the brand's own vocabulary in the Instagram
 * dossier; it is description, not marketing invention, and carries no price
 * or size claim (both are still unknown — see PROJECT.md).
 */
export const CATEGORIES: Record<CategoryId, Category> = {
  balaclavas: {
    id: "balaclavas",
    slug: "balaclavas",
    name: "ბალაკლავები",
    nameCaps: "ᲑᲐᲚᲐᲙᲚᲐᲕᲔᲑᲘ",
    intro:
      "ბრენდის ყველაზე ცნობადი ნივთი. ვარსკვლავი, მზესუმზირა, გული — თითოეული მოტივი ცალკე იქსოვება და ზემოდან ეკერება. ზრდასრულის და ბავშვის ზომებში.",
    yarn: "petrol",
    motif: "star",
    order: 1,
  },
  hats: {
    id: "hats",
    slug: "hats",
    name: "ქუდები",
    nameCaps: "ᲥᲣᲓᲔᲑᲘ",
    intro:
      "ყველაზე ფართო ხაზი — ბერეტი, ბაკეტი, კეპი, პომპონიანი და ყურებიანი. ერთი ზომა, რომელიც იწელება, ან ზომა თქვენი გაზომვით.",
    yarn: "moss",
    motif: "sunflower",
    heroProduct: "star-hat",
    order: 2,
  },
  gloves: {
    id: "gloves",
    slug: "gloves",
    name: "ხელთათმნები",
    nameCaps: "ᲮᲔᲚᲗᲐᲗᲛᲜᲔᲑᲘ",
    intro:
      "უთითო ხელთათმნები, სამაჯურ-მანჟეტები და დახურული თათმნები. თითქმის ყოველთვის ქუდთან ან შარფთან ერთად იქსოვება.",
    yarn: "wine",
    motif: "star",
    heroProduct: "star-gloves",
    order: 3,
  },
  scarves: {
    id: "scarves",
    slug: "scarves",
    name: "შარფები",
    nameCaps: "ᲨᲐᲠᲤᲔᲑᲘ",
    intro:
      "გრანი-კვადრატების შარფი, სამკუთხა თავშალი და საყელო-ხვევია. ზამთრის სქელი აკრილი და ზაფხულის ბამბა.",
    yarn: "marigold",
    motif: "granny-square",
    order: 4,
  },
  bags: {
    id: "bags",
    slug: "bags",
    name: "ჩანთები",
    nameCaps: "ᲩᲐᲜᲗᲔᲑᲘ",
    intro:
      "ყვავილის ფორმის ჩანთები, ბადისებრი საზღვაო ჩანთა და პატარა ხელჩანთები. შიგნით ასტარი, ხშირად ჯიბეც.",
    yarn: "fuchsia",
    motif: "lily",
    heroProduct: "flower-bag",
    order: 5,
  },
  knitwear: {
    id: "knitwear",
    slug: "knitwear",
    name: "ჯემპრები",
    nameCaps: "ᲯᲔᲛᲞᲠᲔᲑᲘ",
    intro:
      "გრანი-კვადრატების ჯემპრები და კარდიგანები, ბოლეროები. ყველაზე დიდი ნამუშევარი — ერთ ნივთზე რამდენიმე დღე მუშაობაა.",
    yarn: "rust",
    motif: "granny-square",
    order: 6,
  },
  summer: {
    id: "summer",
    slug: "summer",
    name: "ზაფხული",
    nameCaps: "ᲖᲐᲤᲮᲣᲚᲘ",
    intro:
      "ბამბა აკრილის ნაცვლად — ტოპები, ბადის ჟილეტი, ეკრიუ ბერეტები და საზღვაო ჩანთები.",
    yarn: "ecru",
    motif: "starfish",
    order: 7,
  },
  sets: {
    id: "sets",
    slug: "sets",
    name: "კომპლექტები",
    nameCaps: "ᲙᲝᲛᲞᲚᲔᲥᲢᲔᲑᲘ",
    intro:
      "ორეული, სამეული, ოთხეული — ქუდი, ხელთათმანი და შარფი ერთ ფერში და ერთ სტილში. კომპლექტად ყოველთვის ერთიანი ნამუშევარია.",
    yarn: "powder",
    motif: "snowflake",
    heroProduct: "sunflower-set",
    order: 8,
  },
};
