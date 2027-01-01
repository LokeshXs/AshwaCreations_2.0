import type { MetadataRoute } from "next";
import { legalPages, legalReady } from "@/lib/legal";
import { botPath, site } from "@/lib/site";

/** Add new pages here. The legal pages join once their details are filled in. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", botPath, ...(legalReady ? Object.keys(legalPages) : [])];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
