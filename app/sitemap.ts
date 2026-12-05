import type { MetadataRoute } from "next";
import { AUTOS, SITE_URL } from "@/lib/autos";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL + "/", changeFrequency: "daily", priority: 1 },
    ...AUTOS.map((a) => ({ url: `${SITE_URL}/autos/${a.slug}`, changeFrequency: "weekly" as const, priority: 0.8 })),
  ];
}
