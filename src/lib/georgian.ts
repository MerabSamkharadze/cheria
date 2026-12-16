/**
 * Mkhedruli (U+10D0–10FA) → Mtavruli (U+1C90–1CBA), offset +0x0BC0.
 *
 * This exists ONLY to verify hand-authored capitals in development. Georgian
 * Mkhedruli is unicameral and Unicode defines no uppercase mapping, so
 * `text-transform: uppercase` is unreliable — Blink and Gecko deliberately
 * disable it, WebKit applies it. Mtavruli is therefore written literally in
 * the content (see DESIGN.md). Calling this at render time would reintroduce
 * exactly the fragility the literal authoring avoids, so don't.
 */
export function toMtavruli(s: string): string {
  return [...s]
    .map((c) => {
      const n = c.codePointAt(0)!;
      return n >= 0x10d0 && n <= 0x10fa ? String.fromCodePoint(n + 0x0bc0) : c;
    })
    .join("");
}
