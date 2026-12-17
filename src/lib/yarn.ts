/**
 * The yarn palette.
 *
 * Colour here is PRODUCT DATA, not theme state: a swatch is rendered from
 * this record with an inline `--yarn`, because Tailwind cannot generate a
 * class from a runtime value. `globals.css` mirrors the same hexes as
 * `--color-yarn-*` for static chrome; a test should assert the two agree.
 */
export type YarnId =
  | "moss"
  | "marigold"
  | "rust"
  | "wine"
  | "petrol"
  | "powder"
  | "ecru"
  | "fuchsia"
  | "bubblegum"
  | "violet"
  | "red"
  | "black";

export type Yarn = {
  id: YarnId;
  /** Georgian name, shown next to "ფერი:" on the product page. */
  name: string;
  hex: string;
  /** Pale yarns need a ring or they vanish against the sand ground. */
  needsBorder?: boolean;
};

export const YARNS: Record<YarnId, Yarn> = {
  moss: { id: "moss", name: "ზეთისხილისფერი", hex: "#566324" },
  marigold: { id: "marigold", name: "მზესუმზირისფერი", hex: "#e3a11c" },
  rust: { id: "rust", name: "ჟანგისფერი", hex: "#a6412a" },
  wine: { id: "wine", name: "ღვინისფერი", hex: "#7c2a3c" },
  petrol: { id: "petrol", name: "ნავთისფერი", hex: "#2c6b74" },
  powder: { id: "powder", name: "ფაფუკი ცისფერი", hex: "#8fc4ce" },
  ecru: { id: "ecru", name: "ეკრიუ", hex: "#e3d9c4", needsBorder: true },
  fuchsia: { id: "fuchsia", name: "ფუქსია", hex: "#c9316e" },
  bubblegum: { id: "bubblegum", name: "ვარდისფერი", hex: "#e88aae" },
  violet: { id: "violet", name: "იისფერი", hex: "#6b3c8c" },
  red: { id: "red", name: "წითელი", hex: "#c62828" },
  black: { id: "black", name: "შავი", hex: "#141414" },
};

export const yarnHex = (id: YarnId) => YARNS[id].hex;
