import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, alternates: { languages: { en: `${site.url}/`, fr: `${site.url}/fr` } } },
    { url: `${site.url}/fr`, alternates: { languages: { en: `${site.url}/`, fr: `${site.url}/fr` } } },
  ];
}
