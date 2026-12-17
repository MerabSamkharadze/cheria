import { createStore } from "./persist";

/**
 * The saved pieces — the heart on a product card.
 *
 * It persists for one reason: before this it did not. The heart was local
 * `useState`, so it forgot on every navigation, which VOICE.md's rule ("do
 * not write a sentence the catalogue cannot back") makes an affordance the
 * site could not back — the same ground the handler-less share button was
 * deleted on. Saved pieces are listed on `/cart` under the order list, so
 * the mark leads somewhere.
 *
 * Slugs only. Resolution goes through the same content-seam index the cart
 * uses, for the same reason.
 */
const EMPTY: string[] = Object.freeze([]) as unknown as string[];

const revive = (raw: unknown): string[] => {
  if (!Array.isArray(raw)) return EMPTY;
  const slugs = raw.filter(
    (slug, i): slug is string =>
      typeof slug === "string" && !!slug && raw.indexOf(slug) === i,
  );
  return slugs.length ? slugs : EMPTY;
};

export const savedStore = createStore<string[]>("cheria.saved.v1", EMPTY, revive);

export function toggleSaved(slug: string) {
  const slugs = savedStore.get();
  const next = slugs.includes(slug)
    ? slugs.filter((s) => s !== slug)
    : [slug, ...slugs];
  savedStore.set(next.length ? next : EMPTY);
}

export function removeSaved(slug: string) {
  const next = savedStore.get().filter((s) => s !== slug);
  savedStore.set(next.length ? next : EMPTY);
}
