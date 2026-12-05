import { site } from "@/data/profile";

/**
 * RFC 9116 security.txt. Points researchers to the contact page; no email address is published here.
 * Statically generated at build time.
 */
export function GET() {
  const base = site.url.replace(/\/$/, "");
  const body = [
    "# Static personal portfolio. No accounts, stored form data or public APIs.",
    `Contact: ${base}/contact`,
    "Expires: 2027-12-31T23:59:59.000Z",
    "Preferred-Languages: en",
    `Canonical: ${base}/.well-known/security.txt`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
