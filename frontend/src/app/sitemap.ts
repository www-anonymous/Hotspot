import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://hotspot.com";
  return ["", "/candidates", "/employers", "/how-it-works", "/pricing", "/about", "/contact", "/privacy", "/terms", "/cookies"].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date("2026-12-11"),
  }));
}
