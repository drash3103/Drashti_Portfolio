import type { MetadataRoute } from "next";
import { featuredProjects } from "@/content/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://drash3103.github.io";
  const staticRoutes = [
    "",
    "/about",
    "/work",
    "/research",
    "/experience",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-11-25"),
  }));

  const projectRoutes = featuredProjects.map((p) => ({
    url: `${baseUrl}/work/${p.slug}`,
    lastModified: new Date("2026-11-25"),
  }));

  return [...staticRoutes, ...projectRoutes];
}
