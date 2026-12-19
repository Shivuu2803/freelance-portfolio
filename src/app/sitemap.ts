import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { work } from "@/lib/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", ...work.map((w) => `/work/${w.slug}`), ...work.flatMap((w) => (w.demo ? [w.demo] : []))];
  return pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p ? 0.7 : 1 }));
}
