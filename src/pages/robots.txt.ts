export const GET = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: https://infinicosoftware.com/sitemap.xml\n`, {
    headers: { "Content-Type": "text/plain" },
  });
