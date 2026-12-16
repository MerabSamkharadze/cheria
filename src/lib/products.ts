import type { YarnId } from "./yarn";

export type Availability = "ready" | "made-to-order" | "sold-out";

export type ProductImage = {
  src: string;
  alt: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  /** Short line under the price, houseplant-style. */
  blurb: string;
  price: number;
  compareAt?: number;
  colorways: YarnId[];
  /**
   * Which gallery image shows each colourway, by index into `images`.
   * Only a few pieces were photographed in more than one yarn, so most
   * entries point back at the hero rather than pretend a shot exists.
   */
  colorShots?: number[];
  sizes: { id: string; label: string; note: string }[];
  images: ProductImage[];
  availability: Availability;
  leadTime?: string;
  badge?: string;
  rating?: { score: number; count: number };
  details: { materials: string; care: string[]; sizing: string; shipping: string };
};

/**
 * Photography note: every image below is a real frame from @cheria_fotine,
 * cropped to 4:5. The olive-paper backdrop series is the brand's own studio
 * shoot, so those read as catalogue shots; the rest are reel covers. Several
 * frames per product come from the same clip, which is why some angles sit
 * close together — a dedicated shoot is still the right next step.
 */
export const PRODUCTS: Product[] = [
  {
    slug: "sunflower-set",
    name: "მზესუმზირის ნაკრები",
    category: "კომპლექტები",
    blurb:
      "ქუდი, გრანი-კვადრატების შარფი და უთითო ხელთათმნები — ერთ ხელნაკერში. მზესუმზირა ცალკე იქსოვება და ზემოდან ეკერება.",
    price: 215,
    compareAt: 265,
    colorways: ["moss", "marigold"],
    colorShots: [0, 0],
    sizes: [{ id: "one", label: "ერთი ზომა", note: "56–59 სმ" }],
    images: [
      { src: "/products/sunflower-set/1.jpg", alt: "სრული ნაკრები — ქუდი, შარფი და ხელთათმნები" },
      { src: "/products/sunflower-set/2.jpg", alt: "ქუდი და ხელთათმნები ახლო ხედიდან" },
      { src: "/products/sunflower-set/3.jpg", alt: "ქუდის თხემი მზესუმზირის მოტივით" },
      { src: "/products/sunflower-set/4.jpg", alt: "ქუდი გვერდიდან" },
      { src: "/products/sunflower-set/5.jpg", alt: "ქუდი წინიდან, მოდელზე" },
    ],
    availability: "made-to-order",
    leadTime: "10–14 სამუშაო დღე",
    badge: "კომპლექტი",
    rating: { score: 5, count: 12 },
    details: {
      materials: "100% აკრილი, სქელი ძაფი. მზესუმზირის გულები ცალკე ფერის ძაფით.",
      care: [
        "ხელით რეცხვა ცივ წყალში",
        "არ დაწნეხოთ — წყალი ხელით გამოწურეთ",
        "გაშალეთ ბრტყლად და ასე გააშრეთ",
        "არ გააუთოთ აპლიკაციაზე",
      ],
      sizing: "ქუდი ერთი ზომისაა და იწელება 56–59 სმ გარშემოწერილობაზე. შარფი 160 სმ სიგრძისაა.",
      shipping:
        "ნაკრები მთლიანად ხელით იქსოვება, ამიტომ 10–14 სამუშაო დღეა საჭირო. ვაგზავნით საქართველოში, ევროპასა და აშშ-ში.",
    },
  },
  {
    slug: "star-hat",
    name: "ვარსკვლავიანი ქუდი",
    category: "ქუდები",
    blurb:
      "გრანი-კვადრატებისგან აწყობილი ქუდი, ყურებამდე ჩამოსული. თითოეულ გვერდზე სხვა მოტივია — ვარსკვლავი, მზესუმზირა, სუფთა ბლოკი.",
    price: 140,
    colorways: ["moss", "marigold", "wine", "petrol"],
    colorShots: [0, 0, 2, 1],
    sizes: [{ id: "one", label: "ერთი ზომა", note: "55–58 სმ" }],
    images: [
      { src: "/products/star-hat/1.jpg", alt: "ქუდი უკნიდან — ვარსკვლავი და მზესუმზირა" },
      { src: "/products/star-hat/2.jpg", alt: "ვარსკვლავის მოტივი ახლო ხედიდან" },
      { src: "/products/star-hat/3.jpg", alt: "ქუდი ღვინისფერ-ზეთისხილისფერ ვარიანტში" },
      { src: "/products/star-hat/4.jpg", alt: "ორი ქუდი გვერდიგვერდ" },
      { src: "/products/star-hat/5.jpg", alt: "ქუდი მოდელზე, უკნიდან" },
    ],
    availability: "made-to-order",
    leadTime: "7–10 სამუშაო დღე",
    badge: "ბესტსელერი",
    rating: { score: 4.9, count: 41 },
    details: {
      materials: "100% აკრილი. ყურის ნაწილი ორმაგი ძაფით — ქარს არ ატარებს.",
      care: [
        "ხელით რეცხვა ცივ წყალში",
        "ფორმის შესანარჩუნებლად გააშრეთ ბრტყლად",
        "არ გაახმოთ რადიატორზე",
      ],
      sizing: "ერთი ზომა, 55–58 სმ. ყურის ფრთები 11 სმ სიგრძისაა.",
      shipping: "მზადდება შეკვეთით, 7–10 სამუშაო დღე. მიწოდება მთელ მსოფლიოში.",
    },
  },
  {
    slug: "starfish-set",
    name: "ზღვის ვარსკვლავის ნაკრები",
    category: "კომპლექტები",
    blurb:
      "ბერეტი, ბადისებრი ჩანთა და ტოპი — ერთი ძაფიდან, ზღვის ვარსკვლავის აპლიკაციებით. ზაფხულის ბამბა, არა აკრილი.",
    price: 245,
    colorways: ["ecru", "rust"],
    colorShots: [0, 0],
    sizes: [
      { id: "s", label: "S/M", note: "ტოპი 34–38" },
      { id: "l", label: "L/XL", note: "ტოპი 40–44" },
    ],
    images: [
      { src: "/products/starfish-set/1.jpg", alt: "ბერეტი ზღვის ვარსკვლავით, ახლო ხედი" },
      { src: "/products/starfish-set/2.jpg", alt: "სრული ნაკრები — ბერეტი, ტოპი და ბადე" },
      { src: "/products/starfish-set/3.jpg", alt: "ბადისებრი ჩანთა მხარზე" },
      { src: "/products/starfish-set/4.jpg", alt: "ტოპი და ბადე ახლო ხედიდან" },
      { src: "/products/starfish-set/5.jpg", alt: "ბერეტი გვერდიდან" },
    ],
    availability: "made-to-order",
    leadTime: "12–16 სამუშაო დღე",
    badge: "ზაფხული",
    rating: { score: 5, count: 8 },
    details: {
      materials: "100% ბამბა. ზღვის ვარსკვლავები ცალკე იქსოვება და ხელით ეკერება.",
      care: [
        "ხელით რეცხვა ცივ წყალში",
        "ბამბა პირველი რეცხვის შემდეგ ოდნავ იკუმშება",
        "გააშრეთ ბრტყლად, ჩრდილში",
      ],
      sizing: "ბერეტი ერთი ზომისაა. ტოპი ორ ზომაში — იხილეთ ზომების ცხრილი.",
      shipping: "სამი ნივთი ცალ-ცალკე იქსოვება, ამიტომ 12–16 სამუშაო დღეა საჭირო.",
    },
  },
  {
    slug: "flower-bag",
    name: "ყვავილის ჩანთა",
    category: "ჩანთები",
    blurb:
      "ხუთფურცლიანი ყვავილი, რომელიც ჩანთაა. გრძელი სახელური მხარზე გადასაგდებად, შიგნით ასტარი და ჯიბე.",
    price: 165,
    colorways: ["bubblegum", "violet"],
    colorShots: [0, 1],
    sizes: [{ id: "one", label: "ერთი ზომა", note: "32 × 30 სმ" }],
    images: [
      { src: "/products/flower-bag/1.jpg", alt: "ვარდისფერი ყვავილის ჩანთა მხარზე" },
      { src: "/products/flower-bag/2.jpg", alt: "იისფერი ვარიანტი, სრული ტანი" },
      { src: "/products/flower-bag/3.jpg", alt: "ჩანთა გვერდიდან" },
      { src: "/products/flower-bag/4.jpg", alt: "იისფერი ჩანთა ახლო ხედიდან" },
      { src: "/products/flower-bag/5.jpg", alt: "ჩანთა მოძრაობაში" },
    ],
    availability: "made-to-order",
    leadTime: "8–12 სამუშაო დღე",
    rating: { score: 4.8, count: 19 },
    details: {
      materials: "აკრილი ბამბის ნაზავით. შიგნით ქსოვილის ასტარი და ერთი ჯიბე.",
      care: [
        "ლაქა მოიწმინდეთ ნესტიანი ტილოთი",
        "სრული რეცხვა — მხოლოდ ხელით, ცივ წყალში",
        "გააშრეთ ბრტყლად, ფურცლები გაშლილი",
      ],
      sizing: "ყვავილის დიამეტრი 32 სმ, სიღრმე 30 სმ. სახელური 60 სმ.",
      shipping: "მზადდება შეკვეთით, 8–12 სამუშაო დღე.",
    },
  },
  {
    slug: "star-gloves",
    name: "ვარსკვლავის ხელთათმნები",
    category: "ხელთათმნები",
    blurb:
      "უთითო ხელთათმნები ხელით ნაქსოვი ვარსკვლავის აპლიკაციით. სქელი აკრილი — თითები თავისუფალია, მტევანი თბილი.",
    price: 55,
    colorways: ["moss", "petrol", "wine", "rust"],
    colorShots: [0, 3, 0, 0],
    sizes: [
      { id: "s", label: "S", note: "16–17 სმ" },
      { id: "m", label: "M", note: "18–19 სმ" },
      { id: "l", label: "L", note: "20–21 სმ" },
    ],
    images: [
      { src: "/products/star-gloves/1.jpg", alt: "ხელთათმნები მოდელზე, ზეთისხილისფერი" },
      { src: "/products/star-gloves/2.jpg", alt: "ხელთათმნები ხელში, ვარსკვლავის აპლიკაცია" },
      { src: "/products/star-gloves/3.jpg", alt: "ხელთათმნები სრულ ტანზე" },
      { src: "/products/star-gloves/4.jpg", alt: "ფირუზისფერი ვარიანტი ყვითელი ვარსკვლავით" },
    ],
    availability: "made-to-order",
    leadTime: "5–7 სამუშაო დღე",
    rating: { score: 4.9, count: 34 },
    details: {
      materials: "100% აკრილი, სქელი ძაფი. ვარსკვლავი ცალკე იქსოვება და ხელით ეკერება.",
      care: [
        "ხელით რეცხვა ცივ წყალში",
        "არ დაწნეხოთ — წყალი ხელით გამოწურეთ",
        "გაშალეთ ბრტყლად და ასე გააშრეთ",
      ],
      sizing: "გაზომეთ მტევნის გარშემოწერილობა ცერის გარეშე და შეადარეთ ზომას.",
      shipping: "მზადდება შეკვეთით, 5–7 სამუშაო დღე. მიწოდება მთელ მსოფლიოში.",
    },
  },
];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}
