import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/layout/page-container";
import { PageHero } from "@/components/layout/page-hero";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { Reveal } from "@/components/sections/reveal";
import { pageAlternates } from "@/lib/seo";
import { faqEntries, type FaqEntry } from "@/lib/faq";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumbs";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.faq" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: pageAlternates("/faq", locale),
  };
}

const categoryGroups: {
  key: "basics" | "process" | "privacy";
  entryKeys: string[];
}[] = [
  { key: "basics", entryKeys: ["tenants", "types", "inherited", "binding"] },
  {
    key: "process",
    entryKeys: [
      "information",
      "assessment",
      "multiple",
      "duration",
      "afterSubmission",
      "renovation",
      "documents",
    ],
  },
  { key: "privacy", entryKeys: ["confidentiality"] },
];

function groupEntries(entryKeys: string[]): FaqEntry[] {
  return entryKeys
    .map((key) => faqEntries.find((entry) => entry.key === key))
    .filter((entry): entry is FaqEntry => Boolean(entry));
}

export default async function FaqPage({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("faqPage");

  return (
    <>
      <BreadcrumbJsonLd locale={locale} current={{ key: "faq", path: "/faq" }} />

      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        intro={t("hero.intro")}
        meta="12"
      />

      <section className="bg-cream-soft">
        <PageContainer wide className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-4xl space-y-16">
            {categoryGroups.map((group, groupIndex) => (
              <Reveal key={group.key} delay={groupIndex * 0.04}>
                <div>
                  <h2 className="eyebrow flex items-center gap-3 text-slate">
                    <span aria-hidden="true" className="h-px w-6 bg-gold" />
                    {t(`categories.${group.key}`)}
                  </h2>
                  <FAQAccordion
                    entries={groupEntries(group.entryKeys)}
                    className="mt-6 border-t border-hairline"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="border-t border-hairline bg-sand">
        <PageContainer wide className="py-20 text-center sm:py-24">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-[2rem] leading-[1.02] text-ink sm:text-[2.7rem]">
              {t("contactCta.title")}
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-[1rem] leading-relaxed text-slate">
              {t("contactCta.body")}
            </p>
            <div className="mt-9">
              <Button asChild size="lg">
                <Link href="/contact">{t("contactCta.button")}</Link>
              </Button>
            </div>
          </Reveal>
        </PageContainer>
      </section>
    </>
  );
}
