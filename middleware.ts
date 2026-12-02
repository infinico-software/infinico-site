// Vercel Routing Middleware (framework-agnostic, runs at the edge before the static cache).
// Only handles "/" : sends each visitor to their language.
// Priority: saved choice (cookie) > country from IP > English.

export const config = { matcher: ["/"] };

const LANGS = ["en", "es", "de", "pt"] as const;
type Lang = (typeof LANGS)[number];

const BY_COUNTRY: Record<string, Lang> = {};
for (const c of "AR UY ES MX CL CO PE PY BO EC VE CR PA DO GT HN SV NI CU PR GQ".split(" "))
  BY_COUNTRY[c] = "es";
for (const c of "BR PT AO MZ CV GW ST TL".split(" ")) BY_COUNTRY[c] = "pt";
for (const c of "DE AT CH LI".split(" ")) BY_COUNTRY[c] = "de";

export default function middleware(request: Request) {
  const cookie = request.headers.get("cookie") ?? "";
  const saved = /(?:^|;\s*)lang=(en|es|de|pt)\b/.exec(cookie)?.[1] as Lang | undefined;
  const country = (request.headers.get("x-vercel-ip-country") ?? "").toUpperCase();
  const lang: Lang = saved ?? BY_COUNTRY[country] ?? "en";

  const url = new URL(request.url);
  url.pathname = `/${lang}/`;
  return new Response(null, {
    status: 307,
    headers: { Location: url.toString(), "Cache-Control": "private, no-store", Vary: "Cookie" },
  });
}
