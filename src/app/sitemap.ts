import type { MetadataRoute } from "next";
import { CLINIC } from "@/data/clinic";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/services", "/gallery", "/reviews", "/contact"];

  return routes.map((route) => ({
    url: `${CLINIC.seo.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
