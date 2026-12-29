import type { MetadataRoute } from "next";
import { isDraft, site } from "@/config/site";

export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return isDraft ? { rules: { userAgent: "*", disallow: "/" } } : { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
