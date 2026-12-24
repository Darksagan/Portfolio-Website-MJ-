import type { MetadataRoute } from "next";
import { ads } from "@/lib/work";
import { industries } from "@/lib/industries";
import { articles } from "@/lib/lore";
import { nav, site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...nav.map((n) => n.href), "/contact", "/free-social-media-audit", ...industries.map((i) => `/social-media-management/${i.slug}`), ...ads.map((a) => `/work/${a.slug}`), ...articles.map((a) => `/lore/${a.slug}`)].map((p) => ({ url: site.url + p }));
}
