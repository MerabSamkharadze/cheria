/**
 * One `<script type="application/ld+json">`, written the way
 * `node_modules/next/dist/docs/app/guides/json-ld.md` prescribes for this
 * version: a native script tag in the page or layout, never `next/script`,
 * which is built for executable JavaScript and this is data.
 *
 * The `<` escape is from that same guide. Nothing in this catalogue contains
 * a tag today, but a product name arriving from a CMS in phase 3 would be
 * injected straight into the document without it.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
