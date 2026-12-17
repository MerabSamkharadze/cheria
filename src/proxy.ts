import { NextResponse, type NextRequest } from "next/server";

/**
 * HTTP Basic auth for `/admin`, and nothing else.
 *
 * This is the first `proxy.ts` in the project (Next 16's rename of
 * `middleware.ts`), and the matcher keeps it that way: it runs for `/admin/*`
 * and never touches the catalogue, so the 47 prerendered pages still answer
 * from the CDN without a function in front of them.
 *
 * Why Basic rather than a login page: the admin list is read by one person,
 * over HTTPS, and a session cookie plus a sign-in form plus a password reset
 * is a sign-in system — three surfaces to get wrong in exchange for a
 * prettier prompt. The browser remembers Basic credentials, and Vercel's own
 * deployment protection is not available for production on the Hobby plan.
 *
 * **It fails closed.** No `ADMIN_PASSWORD` set means 503, not open access:
 * the one way this could leak every customer's name and phone number is by
 * being forgotten on a deployment, and a blank page is a louder failure than
 * an unlocked one.
 *
 * The username is `admin`; only the password is a secret. The comparison is
 * made against the base64 of the whole credential pair, which avoids
 * decoding entirely — `atob` on a non-Latin-1 password is a silent wrong
 * answer — and it runs in constant time, because a `===` on a secret leaks
 * its prefix one request at a time.
 */
export function proxy(request: NextRequest) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) {
    return new NextResponse("ადმინი გამორთულია — ADMIN_PASSWORD არ არის დაყენებული.", {
      status: 503,
    });
  }

  let expected: string;
  try {
    expected = btoa(`admin:${password}`);
  } catch {
    // A password outside Latin-1 cannot be encoded the way a browser encodes
    // it. Refuse rather than compare something else.
    return new NextResponse("ADMIN_PASSWORD must be ASCII.", { status: 503 });
  }

  const given = request.headers.get("authorization")?.replace(/^Basic\s+/i, "");
  if (given && constantTimeEqual(given, expected)) return NextResponse.next();

  return new NextResponse("ავტორიზაცია საჭიროა", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="cheria", charset="UTF-8"' },
  });
}

function constantTimeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export const config = { matcher: "/admin/:path*" };
