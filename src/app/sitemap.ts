import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    { url: new URL("/privacy", SITE_URL).toString() },
    { url: new URL("/terms", SITE_URL).toString() },
  ];
}
