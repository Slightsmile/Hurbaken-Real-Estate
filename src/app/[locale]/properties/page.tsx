import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/layout/page-container";
import { PageHero } from "@/components/layout/page-hero";
import { EditorialImageSection } from "@/components/sections/editorial-image-section";
import { Reveal } from "@/components/sections/reveal";
import { photos, unsplashUrl, type PhotoKey } from "@/lib/images";
import { pageAlternates } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumbs";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.properties" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: pageAlternates("/properties", locale),
  };
}

type Category = { key: string; photo: PhotoKey };

const categories: Category[] = [
  { key: "apartmentBuildings", photo: "heroApartments" },
  { key: "multiFamilyHomes", photo: "multiFamilyTower" },
  { key: "rentedIndividual", photo: "terracedHouses" },
  { key: "portfolios", photo: "portfolioAerial" },
  { key: "mixedUse", photo: "mixedUseBlock" },
];

const characteristicKeys = ["one", "two", "three"] as const;

export default async function PropertiesPage({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("propertiesPage");

  return (
    <>
      <BreadcrumbJsonLd
        locale={locale}
        current={{ key: "properties", path: "/properties" }}
      />

      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        intro={t("hero.intro")}
        meta="05"
      />

      {categories.map((category, index) => (
        <div key={category.key} className="border-b border-hairline">
          <EditorialImageSection
            eyebrow={String(index + 1).padStart(2, "0")}
            title={t(`categories.${category.key}.title`)}
            lede={t(`categories.${category.key}.description`)}
            imageSrc={unsplashUrl(photos[category.photo], 1080, 810)}
            imageAlt={t(`categories.${category.key}.imageAlt`)}
            imageSide={index % 2 === 0 ? "right" : "left"}
            tone={index % 2 === 1 ? "surface" : "default"}
          >
            <ul className="divide-y divide-hairline border-t border-hairline">
              {characteristicKeys.map((cKey) => (
                <li
                  key={cKey}
                  className="flex items-baseline gap-4 py-4 text-[0.94rem] text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-gold"
                  />
                  {t(`categories.${category.key}.characteristics.${cKey}`)}
                </li>
              ))}
            </ul>
            <Button asChild variant="secondary" className="mt-2">
              <Link href="/sell-your-property">
                {t(`categories.${category.key}.cta`)}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </EditorialImageSection>
        </div>
      ))}

      {/* Unsure section */}
      <section className="bg-cream-soft">
        <PageContainer wide className="py-20 sm:py-24 lg:py-28">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-balance text-[2rem] leading-[1.02] text-ink sm:text-[2.9rem]">
                {t("unsure.title")}
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-[1rem] leading-relaxed text-slate">
                {t("unsure.body")}
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/sell-your-property">
                    {t("unsure.cta")}
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <Link href="/how-it-works">{t("unsure.secondary")}</Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </PageContainer>
      </section>
    </>
  );
}
