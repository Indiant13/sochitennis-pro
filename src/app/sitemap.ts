import type { MetadataRoute } from "next";
import { landings } from "@/config/pages";
import { site } from "@/config/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...landings.map((l) => `/${l.slug}/`)].map((p) => ({ url: site.url + p }));
}
