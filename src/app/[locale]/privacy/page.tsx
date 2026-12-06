import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageContainer } from "@/components/layout/page-container";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/sections/reveal";
import { LegalSections } from "@/components/sections/legal-sections";
import { pageAlternates } from "@/lib/seo";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.privacy" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: pageAlternates("/privacy", locale),
    robots: { index: true, follow: true },
  };
}

const sectionKeys = [
  "controller",
  "dataCollected",
  "purpose",
  "contactForm",
  "retention",
  "sharing",
  "rights",
  "contact",
  "gdpr",
] as const;

export default async function PrivacyPage({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("privacyPage");

  return (
    <>
      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        meta={t("hero.updated")}
      />

      <section className="bg-cream-soft">
        <PageContainer wide className="py-14 sm:py-16">
          <Reveal>
            <p className="mx-auto max-w-3xl rounded-2xl border border-gold/40 bg-cream p-5 text-[0.9rem] leading-relaxed text-ink">
              {t("hero.notice")}
            </p>
          </Reveal>
          <div className="mt-14">
            <LegalSections namespace="privacyPage.sections" keys={sectionKeys} />
          </div>
        </PageContainer>
      </section>
    </>
  );
}
