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
    searchTitle: "ნაქსოვი ბალაკლავები",
    slug: "balaclavas",
    name: "ბალაკლავები",
    nameCaps: "ᲑᲐᲚᲐᲙᲚᲐᲕᲔᲑᲘ",
    intro:
      "აქედან დაიწყო ყველაფერი. ვარსკვლავი, მზესუმზირა, გული — თითოეულს ცალკე ვქსოვთ და ზემოდან ვაკერებთ.",
    yarn: "petrol",
    motif: "star",
    order: 1,
  },
  hats: {
    id: "hats",
    searchTitle: "ხელით ნაქსოვი ქუდები",
    slug: "hats",
    name: "ქუდები",
    nameCaps: "ᲥᲣᲓᲔᲑᲘ",
    intro:
      "აქ ყველაზე დიდი არჩევანია — ბერეტი, ბაკეტი, კეპი, პომპონიანი, ყურებიანი. რომელიც მოგწონთ, იმას მოგქსოვთ თქვენს ფერში.",
    yarn: "moss",
    motif: "sunflower",
    heroProduct: "star-hat",
    order: 2,
  },
  gloves: {
    id: "gloves",
    searchTitle: "ნაქსოვი ხელთათმნები",
    slug: "gloves",
    name: "ხელთათმნები",
    nameCaps: "ᲮᲔᲚᲗᲐᲗᲛᲜᲔᲑᲘ",
    intro:
      "უთითო ხელთათმნები, სამაჯურები და დახურული თათმნები. თითქმის ყოველთვის ქუდთან ან შარფთან ერთად მიდის — ორეულად ან სამეულად.",
    yarn: "wine",
    motif: "star",
    heroProduct: "star-gloves",
    order: 3,
  },
  scarves: {
    id: "scarves",
    searchTitle: "ნაქსოვი შარფები",
    slug: "scarves",
    name: "შარფები",
    nameCaps: "ᲨᲐᲠᲤᲔᲑᲘ",
    intro:
      "გრანი-კვადრატების შარფი, სამკუთხა თავშალი, ყელსახვევი. ზამთარში სქელი აკრილი, ზაფხულში ბამბა.",
    yarn: "marigold",
    motif: "granny-square",
    order: 4,
  },
  bags: {
    id: "bags",
    searchTitle: "ხელით ნაქსოვი ჩანთები",
    slug: "bags",
    name: "ჩანთები",
    nameCaps: "ᲩᲐᲜᲗᲔᲑᲘ",
    intro:
      "ლილიის ჩანთა, ბადისებრი საზღვაო ჩანთა და პატარა ხელჩანთები. შიგნით ასტარი აქვს, ხშირად ჯიბეც.",
    yarn: "fuchsia",
    motif: "lily",
    heroProduct: "flower-bag",
    order: 5,
  },
  knitwear: {
    id: "knitwear",
    searchTitle: "ნაქსოვი ჯემპრები და ჟაკეტები",
    slug: "knitwear",
    name: "ჯემპრები",
    nameCaps: "ᲯᲔᲛᲞᲠᲔᲑᲘ",
    intro:
      "გრანი-კვადრატების ჯემპრები, კარდიგანები, ბოლეროები. ყველაზე დიდი ნამუშევრებია — ერთზე რამდენიმე დღე გვჭირდება.",
    yarn: "rust",
    motif: "granny-square",
    order: 6,
  },
  summer: {
    id: "summer",
    searchTitle: "ზაფხულის ნაქსოვი — ბამბა",
    slug: "summer",
    name: "ზაფხული",
    nameCaps: "ᲖᲐᲤᲮᲣᲚᲘ",
    intro:
      "ზაფხულში ბამბაზე გადავდივართ — ტოპები, ბადის ჟილეტი, ეკრიუ ბერეტები, საზღვაო ჩანთები.",
    yarn: "ecru",
    motif: "starfish",
    order: 7,
  },
  sets: {
    id: "sets",
    searchTitle: "ნაქსოვი კომპლექტები",
    slug: "sets",
    name: "კომპლექტები",
    nameCaps: "ᲙᲝᲛᲞᲚᲔᲥᲢᲔᲑᲘ",
    intro:
      "ორეული, სამეული, ოთხეული — ქუდი, ხელთათმანი და შარფი ერთ ფერში. ერთად ვქსოვთ, რომ ზუსტად მოერგოს ერთმანეთს.",
    yarn: "powder",
    motif: "snowflake",
    heroProduct: "sunflower-set",
    order: 8,
  },
};
