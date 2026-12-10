import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, alternates: { languages: { fr: `${site.url}/`, en: `${site.url}/en` } } },
    { url: `${site.url}/en`, alternates: { languages: { fr: `${site.url}/`, en: `${site.url}/en` } } },
  ];
}
