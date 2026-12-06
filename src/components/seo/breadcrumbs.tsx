import { getTranslations } from "next-intl/server";
import { JsonLd, breadcrumbSchema } from "./json-ld";
import { SITE_URL } from "@/lib/seo";

type BreadcrumbJsonLdProps = {
  locale: string;
  current: { key: string; path: string };
};

/**
 * Breadcrumb structured data: Home → current page.
 */
export async function BreadcrumbJsonLd({
  locale,
  current,
}: BreadcrumbJsonLdProps) {
  const navT = await getTranslations("nav");

  return (
    <JsonLd
      data={breadcrumbSchema(SITE_URL, [
        { name: navT("home"), path: `/${locale}` },
        { name: navT(current.key), path: `/${locale}${current.path}` },
      ])}
    />
  );
}
