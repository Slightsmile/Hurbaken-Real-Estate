import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/layout/page-container";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { CTASection } from "@/components/sections/cta-section";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { Reveal } from "@/components/sections/reveal";
import { photos, unsplashUrl } from "@/lib/images";
import { pageAlternates } from "@/lib/seo";
import { faqEntries } from "@/lib/faq";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumbs";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.howItWorks" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: pageAlternates("/how-it-works", locale),
  };
}

const stepKeys = ["one", "two", "three", "four", "five", "six"] as const;

const processFaqKeys = [
  "binding",
  "information",
  "assessment",
  "duration",
  "afterSubmission",
  "documents",
];

export default async function HowItWorksPage({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("howItWorksPage");

  return (
    <>
      <BreadcrumbJsonLd
        locale={locale}
        current={{ key: "howItWorks", path: "/how-it-works" }}
      />

      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        intro={t("hero.intro")}
        meta="06"
      >
        <Button asChild size="lg">
          <Link href="/sell-your-property">
            {t("cta.button")}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </PageHero>

      {/* Editorial image band */}
      <section className="bg-cream-soft">
        <PageContainer wide className="py-14 sm:py-16">
          <Reveal>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] sm:aspect-[2.4/1]">
              <Image
                src={unsplashUrl(photos.residentialStreet, 2000, 900)}
                alt={t("hero.imageAlt")}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </PageContainer>
      </section>

      {/* Process list */}
      <section className="bg-cream-soft pb-20 sm:pb-24 lg:pb-28">
        <PageContainer wide>
          <ol className="border-t border-ink/15">
            {stepKeys.map((key, index) => (
              <li key={key} className="border-b border-ink/15">
                <Reveal delay={index * 0.03}>
                  <div className="grid gap-4 py-8 sm:grid-cols-[auto_1fr_1.2fr] sm:items-baseline sm:gap-10 sm:py-10">
                    <span className="text-[0.72rem] font-semibold tabular-nums tracking-[0.16em] text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-[1.4rem] leading-tight text-ink sm:text-[1.6rem]">
                      {t(`steps.${key}.title`)}
                    </h2>
                    <p className="max-w-xl text-[0.96rem] leading-relaxed text-slate">
                      {t(`steps.${key}.body`)}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </PageContainer>
      </section>

      {/* Inquiry vs binding offer */}
      <section className="border-y border-hairline bg-sand">
        <PageContainer wide className="py-20 sm:py-24">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
              <h2 className="max-w-lg text-[2rem] leading-[1.02] text-ink sm:text-[2.7rem]">
                {t("note.title")}
              </h2>
              <p className="max-w-xl text-[1rem] leading-relaxed text-slate lg:pt-2">
                {t("note.body")}
              </p>
            </div>
          </Reveal>
        </PageContainer>
      </section>

      {/* FAQ subset */}
      <section className="bg-cream-soft">
        <PageContainer wide className="grid gap-12 py-20 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
          <Reveal>
            <SectionHeading eyebrow={t("faq.eyebrow")} title={t("faq.title")} />
            <Button asChild variant="link" className="mt-6 text-[0.9rem]">
              <Link href="/faq">
                {t("faq.link")}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
          <Reveal delay={0.06}>
            <FAQAccordion
              entries={faqEntries}
              limit={processFaqKeys}
              className="border-t border-hairline"
            />
          </Reveal>
        </PageContainer>
      </section>

      <CTASection
        title={t("cta.title")}
        support={t("cta.support")}
        imageSrc={unsplashUrl(photos.multiFamilyTower, 2000, 1200)}
        imageAlt={t("hero.imageAlt")}
        actions={
          <Button asChild size="lg" variant="cream">
            <Link href="/sell-your-property">
              {t("cta.button")}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        }
      />
    </>
  );
}
