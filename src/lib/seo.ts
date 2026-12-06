import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

/**
 * Builds self-referencing canonical + hreflang alternates for a localized page.
 * `path` is the locale-independent route, e.g. "" for the homepage or "/about".
 */
export function pageAlternates(path: string, locale: string): Metadata["alternates"] {
  const suffix = path === "/" ? "" : path;
  return {
    canonical: `${SITE_URL}/${locale}${suffix}`,
    languages: {
      nl: `${SITE_URL}/nl${suffix}`,
      en: `${SITE_URL}/en${suffix}`,
      "x-default": `${SITE_URL}/nl${suffix}`,
    },
  };
}
