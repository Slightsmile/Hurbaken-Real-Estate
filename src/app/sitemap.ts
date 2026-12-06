import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/seo";

const routes = [
  "",
  "/how-it-works",
  "/properties",
  "/about",
  "/faq",
  "/contact",
  "/sell-your-property",
  "/privacy",
  "/imprint",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routing.locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${SITE_URL}/${locale}${route}`,
      lastModified,
      changeFrequency: (route === "" ? "weekly" : "monthly") as
        | "weekly"
        | "monthly",
      priority: route === "" ? 1 : route === "/sell-your-property" ? 0.9 : 0.7,
      alternates: {
        languages: {
          nl: `${SITE_URL}/nl${route}`,
          en: `${SITE_URL}/en${route}`,
          "x-default": `${SITE_URL}/nl${route}`,
        },
      },
    }))
  );
}
