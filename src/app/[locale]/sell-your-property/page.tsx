import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageContainer } from "@/components/layout/page-container";
import { PageHero } from "@/components/layout/page-hero";
import { PropertyInquiryWizard } from "@/components/forms/property-inquiry-wizard";
import { pageAlternates } from "@/lib/seo";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.sell" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: pageAlternates("/sell-your-property", locale),
  };
}

export default async function SellYourPropertyPage({
  params,
}: {
  params: Params;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("sellPage");

  return (
    <>
      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        intro={t("hero.intro")}
      />

      <section className="bg-cream-soft">
        <PageContainer wide className="py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-3xl rounded-[1.75rem] border border-hairline bg-cream p-6 sm:p-10 lg:p-12">
            <PropertyInquiryWizard />
          </div>
        </PageContainer>
      </section>
    </>
  );
}
