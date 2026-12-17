import type { Product } from "../types";

/**
 * Photography note: every image below is a real frame from @cheria_fotine,
 * cropped to 4:5. The olive-paper backdrop series is the brand's own studio
 * shoot, so those read as catalogue shots; the rest are reel covers. Several
 * frames per product come from the same clip, which is why some angles sit
 * close together — a dedicated shoot is still the right next step.
 */
export const PRODUCTS: Product[] = [
  {
    slug: "star-balaclava",
    name: "ვარსკვლავიანი ბალაკლავა",
    categoryId: "balaclavas",
    motifIds: ["star"],
    collectionIds: ["winter-2026"],
    blurb:
      "ჩვენი ყველაზე საყვარელი ნივთი. ვარსკვლავს ცალკე ვქსოვთ და ზემოდან ვაკერებთ — სწორედ ამიტომ არ გამოდის ორი ზუსტად ერთნაირი.",
    colorways: ["moss", "petrol", "wine"],
    colorShots: [0, 1, 2],
    images: [
      { src: "/products/star-balaclava/1.jpg", alt: "ზეთისხილისფერი ბალაკლავა ნარინჯისფერი ვარსკვლავით, უკანა ხედი" },
      { src: "/products/star-balaclava/2.jpg", alt: "ნავთისფერი ბალაკლავა დიდი წითელ-ყვითელი ვარსკვლავით" },
      { src: "/products/star-balaclava/3.jpg", alt: "ღვინისფერ-ზეთისხილისფერი ბალაკლავა ვარსკვლავით" },
      { src: "/products/star-balaclava/4.jpg", alt: "ბალაკლავა და ვარსკვლავიანი ხელთათმნები, ორეულად" },
    ],
    availability: "made-to-order",
    leadTime: "7–10 სამუშაო დღე",
    badge: "ფავორიტი",
    addedAt: "2026-12-10",
    details: {
      materials: "100% აკრილი, სქელი ძაფი. ვარსკვლავს ცალკე ვქსოვთ და ხელით ვაკერებთ.",
      care: [
        "ხელით რეცხვა ცივ წყალში",
        "არ დაწნეხოთ — წყალი ხელით გამოწურეთ",
        "გაშალეთ ბრტყლად და ასე გააშრეთ",
        "არ გააუთოთ ვარსკვლავზე",
      ],
      shipping:
        "მზადდება შეკვეთით, 7–10 სამუშაო დღე. ვაგზავნით საქართველოში, ევროპასა და აშშ-ში.",
    },
  },
  {
    slug: "classic-balaclava",
    name: "კლასიკური ბალაკლავა",
    categoryId: "balaclavas",
    motifIds: [],
    collectionIds: ["winter-2026"],
    blurb:
      "უმოტივო, სუფთა ფორმა — ყელი და თავი ერთად. ყელს ორმაგი ძაფით ვქსოვთ, ქარს არ ატარებს.",
    colorways: ["wine", "violet", "powder", "bubblegum"],
    colorShots: [0, 1, 2, 3],
    images: [
      { src: "/products/classic-balaclava/1.jpg", alt: "ღვინისფერი ბალაკლავა, წინიდან" },
      { src: "/products/classic-balaclava/2.jpg", alt: "იისფერი ბალაკლავა, ყელი აწეული" },
      { src: "/products/classic-balaclava/3.jpg", alt: "ფაფუკი ცისფერი და თეთრი მელანჟი ბალაკლავა" },
      { src: "/products/classic-balaclava/4.jpg", alt: "ვარდისფერ-ღვინისფერი ზოლებიანი ბალაკლავა" },
    ],
    availability: "made-to-order",
    leadTime: "7–10 სამუშაო დღე",
    addedAt: "2026-11-28",
    details: {
      materials: "100% აკრილი. ყელი ორმაგი ძაფით.",
      care: [
        "ხელით რეცხვა ცივ წყალში",
        "ფორმის შესანარჩუნებლად გააშრეთ ბრტყლად",
        "არ გააშროთ რადიატორზე",
      ],
      shipping:
        "მზადდება შეკვეთით, 7–10 სამუშაო დღე. ვაგზავნით საქართველოში, ევროპასა და აშშ-ში.",
    },
  },
  {
    slug: "sunflower-set",
    name: "მზესუმზირის ნაკრები",
    categoryId: "sets",
    motifIds: ["sunflower", "granny-square"],
    collectionIds: ["winter-2026", "gifts"],
    addedAt: "2025-12-29",
    blurb:
      "ქუდი, გრანი-კვადრატების შარფი და უთითო ხელთათმნები — სამეული ერთ ფერში. მზესუმზირას ცალკე ვქსოვთ და ზემოდან ვაკერებთ.",
    colorways: ["moss", "marigold"],
    colorShots: [0, 0],
    images: [
      { src: "/products/sunflower-set/1.jpg", alt: "სრული სამეული — ქუდი, შარფი და ხელთათმნები" },
      { src: "/products/sunflower-set/2.jpg", alt: "ქუდი და ხელთათმნები ახლო ხედში" },
      { src: "/products/sunflower-set/3.jpg", alt: "ქუდის თხემი მზესუმზირის მოტივით" },
      { src: "/products/sunflower-set/4.jpg", alt: "ქუდი გვერდიდან" },
      { src: "/products/sunflower-set/5.jpg", alt: "ქუდი წინიდან, მოდელზე" },
    ],
    availability: "made-to-order",
    leadTime: "10–14 სამუშაო დღე",
    badge: "სამეული",
    details: {
      materials: "100% აკრილი, სქელი ძაფი. მზესუმზირის გულებს ცალკე ფერის ძაფით ვქსოვთ.",
      care: [
        "ხელით რეცხვა ცივ წყალში",
        "არ დაწნეხოთ — წყალი ხელით გამოწურეთ",
        "გაშალეთ ბრტყლად და ასე გააშრეთ",
        "არ გააუთოთ აპლიკაციაზე",
      ],
      shipping:
        "სამივე ნივთს ცალ-ცალკე ვქსოვთ, ამიტომ 10–14 სამუშაო დღე გვჭირდება. ვაგზავნით საქართველოში, ევროპასა და აშშ-ში.",
    },
  },
  {
    slug: "star-hat",
    name: "ვარსკვლავიანი ქუდი",
    categoryId: "hats",
    motifIds: ["star", "sunflower", "granny-square"],
    collectionIds: ["winter-2026"],
    addedAt: "2025-11-15",
    blurb:
      "გრანი-კვადრატებისგან აწყობილი ქუდი, ყურებამდე ჩამოსული. ყოველ გვერდზე სხვა მოტივია — ვარსკვლავი, მზესუმზირა, სუფთა ბლოკი.",
    colorways: ["moss", "marigold", "wine", "petrol"],
    colorShots: [0, 0, 2, 1],
    images: [
      { src: "/products/star-hat/1.jpg", alt: "ქუდი უკანა ხედში — ვარსკვლავი და მზესუმზირა" },
      { src: "/products/star-hat/2.jpg", alt: "ვარსკვლავის მოტივი ახლო ხედში" },
      { src: "/products/star-hat/3.jpg", alt: "ქუდი ღვინისფერ-ზეთისხილისფერ ვარიანტში" },
      { src: "/products/star-hat/4.jpg", alt: "ორი ქუდი გვერდიგვერდ" },
      { src: "/products/star-hat/5.jpg", alt: "ქუდი მოდელზე, უკანა ხედი" },
    ],
    availability: "made-to-order",
    leadTime: "7–10 სამუშაო დღე",
    badge: "ფავორიტი",
    details: {
      materials: "100% აკრილი. ყურის ნაწილი ორმაგი ძაფით — ქარს არ ატარებს.",
      care: [
        "ხელით რეცხვა ცივ წყალში",
        "ფორმის შესანარჩუნებლად გააშრეთ ბრტყლად",
        "არ გააშროთ რადიატორზე",
      ],
      shipping:
        "მზადდება შეკვეთით, 7–10 სამუშაო დღე. ვაგზავნით საქართველოში, ევროპასა და აშშ-ში.",
    },
  },
  {
    slug: "starfish-set",
    name: "ზღვის ვარსკვლავის ნაკრები",
    categoryId: "summer",
    motifIds: ["starfish"],
    collectionIds: [],
    addedAt: "2026-05-20",
    blurb:
      "ბერეტი, ბადისებრი ჩანთა და ტოპი — ზაფხულის სამეული ზღვის ვარსკვლავებით. ბამბა, აკრილის ნაცვლად.",
    colorways: ["ecru", "rust"],
    colorShots: [0, 0],
    images: [
      { src: "/products/starfish-set/1.jpg", alt: "ეკრიუ ბერეტი ზღვის ვარსკვლავით, ახლო ხედი" },
      { src: "/products/starfish-set/2.jpg", alt: "სრული სამეული — ბერეტი, ტოპი და ბადისებრი ჩანთა" },
      { src: "/products/starfish-set/3.jpg", alt: "ბადისებრი ჩანთა მხარზე" },
      { src: "/products/starfish-set/4.jpg", alt: "ტოპი და ბადე ახლო ხედში" },
      { src: "/products/starfish-set/5.jpg", alt: "ბერეტი გვერდიდან" },
    ],
    availability: "made-to-order",
    leadTime: "12–16 სამუშაო დღე",
    badge: "ზაფხული",
    details: {
      materials: "100% ბამბა. ზღვის ვარსკვლავებს ცალკე ვქსოვთ და ხელით ვაკერებთ.",
      care: [
        "ხელით რეცხვა ცივ წყალში",
        "ბამბა პირველი რეცხვის შემდეგ ოდნავ იკუმშება",
        "გააშრეთ ბრტყლად, ჩრდილში",
      ],
      shipping:
        "სამივე ნივთს ცალ-ცალკე ვქსოვთ, ამიტომ 12–16 სამუშაო დღე გვჭირდება. ვაგზავნით საქართველოში, ევროპასა და აშშ-ში.",
    },
  },
  {
    slug: "flower-bag",
    name: "ლილიის ჩანთა",
    categoryId: "bags",
    motifIds: ["lily"],
    collectionIds: ["gifts"],
    addedAt: "2026-03-10",
    blurb:
      "ხუთფურცლიანი ლილია, რომელიც ჩანთაა. გრძელი სახელური მხარზე გადასაგდებად, შიგნით ასტარი და ჯიბე.",
    colorways: ["bubblegum", "violet"],
    colorShots: [0, 1],
    images: [
      { src: "/products/flower-bag/1.jpg", alt: "ვარდისფერი ლილიის ჩანთა მხარზე" },
      { src: "/products/flower-bag/2.jpg", alt: "იისფერი ლილიის ჩანთა, სრული ტანი" },
      { src: "/products/flower-bag/3.jpg", alt: "ჩანთა გვერდიდან" },
      { src: "/products/flower-bag/4.jpg", alt: "იისფერი ჩანთა ახლო ხედში" },
      { src: "/products/flower-bag/5.jpg", alt: "ჩანთა მოძრაობაში" },
    ],
    availability: "made-to-order",
    leadTime: "8–12 სამუშაო დღე",
    details: {
      materials: "აკრილი ბამბის ნაზავით. შიგნით ქსოვილის ასტარი და ერთი ჯიბე.",
      care: [
        "ლაქა მოიწმინდეთ ნესტიანი ტილოთი",
        "სრული რეცხვა — მხოლოდ ხელით, ცივ წყალში",
        "გააშრეთ ბრტყლად, ფურცლები გაშლილი",
      ],
      shipping:
        "მზადდება შეკვეთით, 8–12 სამუშაო დღე. ვაგზავნით საქართველოში, ევროპასა და აშშ-ში.",
    },
  },
  {
    slug: "star-gloves",
    name: "ვარსკვლავიანი ხელთათმნები",
    categoryId: "gloves",
    motifIds: ["star"],
    collectionIds: ["winter-2026"],
    addedAt: "2026-12-05",
    blurb:
      "უთითო ხელთათმნები, ვარსკვლავი ხელით ნაკერი. სქელი აკრილი — თითები თავისუფალია, მტევანი თბილი.",
    colorways: ["moss", "petrol", "wine", "rust"],
    colorShots: [0, 3, 0, 0],
    images: [
      { src: "/products/star-gloves/1.jpg", alt: "ზეთისხილისფერი ხელთათმნები მოდელზე" },
      { src: "/products/star-gloves/2.jpg", alt: "ხელთათმნები ხელზე, ვარსკვლავი ახლო ხედში" },
      { src: "/products/star-gloves/3.jpg", alt: "ხელთათმნები სრულ ტანზე" },
      { src: "/products/star-gloves/4.jpg", alt: "ნავთისფერი ხელთათმნები ყვითელი ვარსკვლავით" },
    ],
    availability: "made-to-order",
    leadTime: "5–7 სამუშაო დღე",
    details: {
      materials: "100% აკრილი, სქელი ძაფი. ვარსკვლავს ცალკე ვქსოვთ და ხელით ვაკერებთ.",
      care: [
        "ხელით რეცხვა ცივ წყალში",
        "არ დაწნეხოთ — წყალი ხელით გამოწურეთ",
        "გაშალეთ ბრტყლად და ასე გააშრეთ",
      ],
      shipping:
        "მზადდება შეკვეთით, 5–7 სამუშაო დღე. ვაგზავნით საქართველოში, ევროპასა და აშშ-ში.",
    },
  },
  {
    slug: "granny-cardigan",
    name: "გრანი-კვადრატების ჟაკეტი",
    categoryId: "knitwear",
    motifIds: ["granny-square"],
    collectionIds: [],
    blurb:
      "ყოველ კვადრატს ცალკე ვქსოვთ ცენტრიდან და ხელითვე ვაკერებთ მეზობელს. ყველაზე დიდი ნამუშევარი მთელ კატალოგში.",
    colorways: ["rust", "moss", "ecru"],
    colorShots: [0, 1, 2],
    images: [
      { src: "/products/granny-cardigan/1.jpg", alt: "მრავალფერი გრანი-კვადრატების ჟაკეტი, ტყეში" },
      { src: "/products/granny-cardigan/2.jpg", alt: "მწვანე-ზეთისხილისფერი ჟაკეტი მოდელზე" },
      { src: "/products/granny-cardigan/3.jpg", alt: "ყავისფერ-ეკრიუ ჟაკეტი, წინა ხედი" },
      { src: "/products/granny-cardigan/4.jpg", alt: "ზეთისხილისფერი ჟაკეტი სრულ ტანზე" },
    ],
    availability: "made-to-order",
    leadTime: "18–25 სამუშაო დღე",
    addedAt: "2026-10-04",
    details: {
      materials: "აკრილის ნაზავი. ყოველ კვადრატს ცალკე ვქსოვთ და ხელით ვაკერებთ.",
      care: ["ხელით რეცხვა ცივ წყალში", "არ დაწნეხოთ", "გაშალეთ ბრტყლად, ჩრდილში"],
      shipping:
        "ასობით კვადრატისგან იკრიბება, ამიტომ 18–25 სამუშაო დღე გვჭირდება. ვაგზავნით საქართველოში, ევროპასა და აშშ-ში.",
    },
  },
];
