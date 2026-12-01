import type { APIRoute } from "astro";
import { jobs, url, type Lang } from "../lib/data";
export const GET: APIRoute = ({ site }) => {
  const paths = ["/", "/portfolio/", ...jobs.map((j) => `/portfolio/${j.id}/`)];
  const abs = (p: string, l: Lang) => new URL(url(p, l), site).href;
  const body = paths.flatMap((p) => (["th", "en"] as Lang[]).map((l) => `<url><loc>${abs(p, l)}</loc><xhtml:link rel="alternate" hreflang="th" href="${abs(p, "th")}"/><xhtml:link rel="alternate" hreflang="en" href="${abs(p, "en")}"/></url>`)).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`, { headers: { "Content-Type": "application/xml" } });
};
