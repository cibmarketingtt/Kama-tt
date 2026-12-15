import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { vehicles } from "@/lib/vehicles";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/models", "/compare", "/book", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, priority: p === "" ? 1 : 0.8 })),
    ...vehicles.map((v) => ({ url: `${site.url}/models/${v.slug}`, priority: 0.9 })),
  ];
}
