import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl) {
    // Fallback keeps build working; set NEXT_PUBLIC_SITE_URL in production.
    return [];
  }

  const base = siteUrl.replace(/\/$/, "");
  const now = new Date();

  const routes = ["/", "/about", "/privacy", "/terms", "/contact"];

  return routes.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.6,
  }));
}
