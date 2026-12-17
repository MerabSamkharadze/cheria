/**
 * Tell IndexNow what changed.
 *
 * IndexNow is a push protocol: instead of waiting for a crawler to come back,
 * the site announces its URLs and Bing, Yandex, Seznam and Naver all receive
 * the same notification. Google does not participate — Search Console's
 * sitemap and "request indexing" remain the channel there (docs/SEO.md).
 *
 * It matters here for one specific reason. A piece added to
 * `src/content/data/products.ts` appears in `sitemap.xml` the moment the
 * build lands, but a crawler re-reads a sitemap on its own schedule — days,
 * for a site with no authority yet. Running this after a deploy turns that
 * into minutes, and it costs one HTTP request.
 *
 * **The key file is load-bearing.** `public/<key>.txt` must contain exactly
 * the key and nothing else — no trailing newline, which is why it was written
 * with `printf` and not `echo`. IndexNow fetches it to prove the submitter
 * controls the host; if it 404s or its contents differ, every URL in the
 * request is rejected and the API still answers 200, so a silent failure is
 * the normal failure. This script therefore checks the file first.
 *
 *   pnpm indexnow                      # reads the live sitemap
 *   pnpm indexnow https://cheria.ge/product/star-balaclava   # one URL
 *
 * No dependencies, like the other scripts in here.
 */

import { readdir } from "node:fs/promises";

const SITE =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ?? "https://cheria.ge";
const HOST = new URL(SITE).host;

const keyFile = (await readdir("public")).find((f) => /^[0-9a-f]{8,128}\.txt$/.test(f));
if (!keyFile) {
  console.error("No IndexNow key file in public/. Expected <hex>.txt — see docs/SEO.md.");
  process.exit(1);
}
const key = keyFile.replace(/\.txt$/, "");

// The key file has to be reachable at the host we are claiming, so check the
// deployed copy rather than the local one: a key that exists only on this
// machine is the exact silent failure described above.
const hosted = await fetch(`${SITE}/${keyFile}`).catch(() => null);
const hostedKey = hosted?.ok ? (await hosted.text()).trim() : null;
if (hostedKey !== key) {
  console.error(
    `${SITE}/${keyFile} does not serve the key (got ${hostedKey ?? hosted?.status ?? "no response"}).`,
  );
  console.error("Deploy the key file before submitting, or IndexNow drops the request.");
  process.exit(1);
}

let urlList = process.argv.slice(2);
if (urlList.length === 0) {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
if (urlList.length === 0) {
  console.error("Nothing to submit.");
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/IndexNow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key, keyLocation: `${SITE}/${keyFile}`, urlList }),
});

// 200 and 202 both mean accepted; 422 is the one that names a real mistake
// (the URLs do not belong to `host`).
console.log(`${res.status} ${res.statusText} — ${urlList.length} URLs submitted for ${HOST}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
