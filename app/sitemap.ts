import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: "https://sillar.dev/", es: "https://sillar.dev/es" };
  return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
}
