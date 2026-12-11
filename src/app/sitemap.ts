import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/features", "/about", "/contact", "/privacy"];

  return pages.map((page) => ({
    url: new URL(page, siteUrl).toString(),
    changeFrequency: "monthly",
    priority: page === "" ? 1 : 0.7,
  }));
}
