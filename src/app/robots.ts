import type { MetadataRoute } from "next";
import { CLINIC } from "@/data/clinic";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${CLINIC.seo.siteUrl}/sitemap.xml`,
  };
}
