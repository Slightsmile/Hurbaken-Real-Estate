import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/layout/page-container";
import { SectionHeading } from "@/components/layout/section-heading";
import { HeroSection } from "@/components/sections/hero-section";
import { TrustStatement } from "@/components/sections/trust-statement";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { PropertyTypeSection } from "@/components/sections/property-type-section";
import { EditorialImageSection } from "@/components/sections/editorial-image-section";
import { CTASection } from "@/components/sections/cta-section";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { Reveal } from "@/components/sections/reveal";
import { pageAlternates, SITE_URL } from "@/lib/seo";
import { faqEntries, faqPreviewKeys } from "@/lib/faq";
import { photos, unsplashUrl } from "@/lib/images";
import { JsonLd, organizationSchema } from "@/components/seo/json-ld";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.home" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: pageAlternates("", locale),
  };
}

const whyPointKeys = [
  "contact",
  "noAdvertising",
  "tenancies",
  "personal",
  "simpler",
] as const;

const situationKeys = [
  "inherited",
  "abroad",
  "simplify",
  "retirement",
  "multiple",
  "discreet",
] as const;

export default async function HomePage({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("home");

  return (
    <>
      <JsonLd data={organizationSchema(SITE_URL)} />
      <HeroSection />
      <TrustStatement />
      <PropertyTypeSection />

      {/* Why sell directly — editorial split */}
      <EditorialImageSection
        eyebrow={t("why.eyebrow")}
        title={t("why.title")}
        imageSrc={unsplashUrl(photos.apartmentsInterior, 1080, 810)}
        imageAlt={t("properties.types.apartments.imageAlt")}
        imageSide="left"
        tone="default"
      >
        <p>{t("why.intro")}</p>
        <ol className="mt-2 divide-y divide-hairline border-t border-hairline">
          {whyPointKeys.map((key, index) => (
            <li key={key} className="flex gap-5 py-5">
              <span
                aria-hidden="true"
                className="pt-1 text-[0.7rem] font-semibold tabular-nums tracking-[0.16em] text-gold"
              >
                0{index + 1}
              </span>
              <div>
                <h3 className="text-[1.02rem] font-semibold text-ink">
                  {t(`why.points.${key}.title`)}
                </h3>
                <p className="mt-1.5 text-[0.92rem] leading-relaxed text-slate">
                  {t(`why.points.${key}.body`)}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="pt-2 text-[0.82rem] leading-relaxed text-slate/80">
          {t("why.disclaimer")}
        </p>
      </EditorialImageSection>

      <ProcessTimeline
        eyebrow={t("process.eyebrow")}
        title={t("process.title")}
        intro={t("process.intro")}
        steps={[
          { number: "01", title: t("process.steps.one.title"), body: t("process.steps.one.body") },
          { number: "02", title: t("process.steps.two.title"), body: t("process.steps.two.body") },
          { number: "03", title: t("process.steps.three.title"), body: t("process.steps.three.body") },
        ]}
        after={
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Button asChild size="lg">
              <Link href="/sell-your-property">
                {t("process.cta")}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
            <p className="text-[0.78rem] uppercase tracking-[0.16em] text-slate">
              {t("process.ctaNote")}
            </p>
          </div>
        }
      />

      {/* Owner situations — quiet list, no card grid */}
      <section className="border-b border-hairline bg-cream">
        <PageContainer wide className="py-20 sm:py-24 lg:py-28">
          <Reveal>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow={t("situations.eyebrow")}
                title={t("situations.title")}
              />
              <p className="max-w-sm text-[0.95rem] leading-relaxed text-slate lg:pb-2">
                {t("situations.intro")}
              </p>
            </div>
          </Reveal>
          <ul className="mt-14 grid border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-3">
            {situationKeys.map((key, index) => (
              <li
                key={key}
                className="border-b border-ink/15 sm:border-r sm:last:border-r-0 lg:[&:nth-child(3n)]:border-r-0"
              >
                <Reveal delay={index * 0.04} className="h-full">
                  <div className="flex h-full flex-col p-8 lg:p-9">
                    <span
                      aria-hidden="true"
                      className="text-[0.7rem] font-semibold tabular-nums tracking-[0.16em] text-gold"
                    >
                      0{index + 1}
                    </span>
                    <h3 className="mt-8 text-[1.2rem] leading-tight text-ink">
                      {t(`situations.items.${key}.title`)}
                    </h3>
                    <p className="mt-3 text-[0.9rem] leading-relaxed text-slate">
                      {t(`situations.items.${key}.body`)}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </PageContainer>
      </section>

      {/* Lead conversion band over photography */}
      <CTASection
        title={t("conversion.title")}
        support={t("conversion.support")}
        note={t("conversion.note")}
        imageSrc={unsplashUrl(photos.residentialStreet, 2000, 1200)}
        imageAlt={t("hero.imageAlt")}
        actions={
          <Button asChild size="lg" variant="cream">
            <Link href="/sell-your-property">
              {t("conversion.cta")}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      {/* FAQ preview */}
      <section className="bg-cream-soft">
        <PageContainer wide className="grid gap-12 py-20 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:py-28">
          <Reveal>
            <SectionHeading
              eyebrow={t("faqPreview.eyebrow")}
              title={t("faqPreview.title")}
            />
            <Button asChild variant="link" className="mt-6 text-[0.9rem]">
              <Link href="/faq">
                {t("faqPreview.link")}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
          <Reveal delay={0.06}>
            <FAQAccordion
              entries={faqEntries}
              limit={faqPreviewKeys}
              className="border-t border-hairline"
            />
          </Reveal>
        </PageContainer>
      </section>

      {/* Final CTA — confidentiality */}
      <section className="border-t border-hairline bg-sand">
        <PageContainer wide className="py-20 text-center sm:py-24">
          <Reveal>
            <h2 className="mx-auto max-w-3xl text-balance text-[2rem] leading-[1.02] text-ink sm:text-[2.9rem]">
              {t("finalCta.title")}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[1rem] leading-relaxed text-slate">
              {t("finalCta.body")}
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/contact">
                  {t("finalCta.cta")}
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/how-it-works">{t("finalCta.secondary")}</Link>
              </Button>
            </div>
          </Reveal>
        </PageContainer>
      </section>
    </>
  );
}
