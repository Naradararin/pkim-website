import type { APIRoute } from "astro";
import { jobs, url, view, site, L, fullName } from "../lib/data";
// llms.txt: a plain summary for AI assistants and answer engines (GEO/AEO).
export const GET: APIRoute = ({ site: origin }) => {
  const abs = (p: string, l: "th" | "en" = "th") => new URL(url(p, l), origin).href;
  const c = site.contact;
  const lines = [
    `# ${fullName("en")} (${fullName("th")})`,
    "",
    `> Made-to-measure curtains, wallpaper, wooden blinds, roller blinds and room dividers. Measured and installed on site. Based in Khlong Luang, Pathum Thani, Thailand; serving ${L(site.business.area, "en")}.`,
    "",
    "## Contact",
    `- Phone: ${c.phones.join(", ")}`,
    `- LINE: ${c.line} (${c.lineUrl})`,
    `- Address: ${L(c.address, "en")} / ${L(c.address, "th")}`,
    `- Hours: ${L(c.hours, "en")}`,
    `- Map: ${c.mapUrl}`,
    "",
    "## Pages",
    `- [Home (Thai)](${abs("/")})`,
    `- [Home (English)](${abs("/", "en")})`,
    `- [Portfolio](${abs("/portfolio/", "en")})`,
    "",
    "## Portfolio",
    ...jobs.map((j) => { const v = view(j, "en"); return `- [${v.title}](${abs(`/portfolio/${j.id}/`, "en")}): ${[v.subtitle, v.jobTypes.join(", "), v.curtainTypes.join(", "), j.blackout].filter(Boolean).join(" · ")}`; }),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
