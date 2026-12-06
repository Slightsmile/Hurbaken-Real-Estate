import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Mail } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PageContainer } from "@/components/layout/page-container";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/sections/reveal";
import {
  GeneralInquiryForm,
  PropertyShortInquiryForm,
} from "@/components/forms/contact-forms";
import { PrivacyNotice } from "@/components/layout/privacy-notice";
import { pageAlternates } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumbs";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.contact" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: pageAlternates("/contact", locale),
  };
}

const nextStepKeys = ["one", "two", "three"] as const;

export default async function ContactPage({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("contactPage");
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

  return (
    <>
      <BreadcrumbJsonLd
        locale={locale}
        current={{ key: "contact", path: "/contact" }}
      />

      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        intro={t("hero.intro")}
      />

      <section className="bg-cream-soft">
        <PageContainer wide className="grid gap-14 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-24">
          <div className="space-y-16">
            <Reveal>
              <div className="rounded-[1.75rem] border border-hairline bg-cream p-7 sm:p-9">
                <h2 className="text-[1.6rem] leading-tight text-ink">
                  {t("propertyForm.title")}
                </h2>
                <p className="mt-3 max-w-xl text-[0.94rem] leading-relaxed text-slate">
                  {t("propertyForm.intro")}{" "}
                  <Link
                    href="/sell-your-property"
                    className="text-ink underline decoration-gold decoration-1 underline-offset-4 transition-colors hover:decoration-ink"
                  >
                    {t("propertyForm.wizardLink")}
                  </Link>
                </p>
                <div className="mt-8">
                  <PropertyShortInquiryForm />
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-[1.75rem] border border-hairline bg-cream p-7 sm:p-9">
                <h2 className="text-[1.6rem] leading-tight text-ink">
                  {t("generalForm.title")}
                </h2>
                <p className="mt-3 max-w-xl text-[0.94rem] leading-relaxed text-slate">
                  {t("generalForm.intro")}
                </p>
                <div className="mt-8">
                  <GeneralInquiryForm />
                </div>
              </div>
            </Reveal>
          </div>

          <aside className="space-y-6 lg:pt-2">
            {contactEmail ? (
              <Reveal delay={0.05}>
                <div className="rounded-[1.75rem] border border-hairline bg-cream p-7">
                  <div className="flex items-center gap-3 text-gold">
                    <Mail className="size-5" aria-hidden="true" />
                    <h3 className="eyebrow text-slate">{t("email.title")}</h3>
                  </div>
                  <p className="mt-4 text-[0.94rem] leading-relaxed text-slate">
                    {t("email.body")}{" "}
                    <a
                      href={`mailto:${contactEmail}`}
                      className="font-medium text-ink underline decoration-gold decoration-1 underline-offset-4 transition-colors hover:decoration-ink"
                    >
                      {contactEmail}
                    </a>
                  </p>
                </div>
              </Reveal>
            ) : null}

            <Reveal delay={0.08}>
              <div className="rounded-[1.75rem] border border-hairline bg-cream p-7">
                <h3 className="eyebrow text-slate">{t("nextSteps.title")}</h3>
                <ol className="mt-6 space-y-6">
                  {nextStepKeys.map((key, index) => (
                    <li key={key} className="flex gap-4">
                      <span
                        aria-hidden="true"
                        className="text-[0.72rem] font-semibold tabular-nums tracking-[0.16em] text-gold"
                      >
                        0{index + 1}
                      </span>
                      <div>
                        <h4 className="text-[0.98rem] font-semibold text-ink">
                          {t(`nextSteps.items.${key}.title`)}
                        </h4>
                        <p className="mt-1.5 text-[0.9rem] leading-relaxed text-slate">
                          {t(`nextSteps.items.${key}.body`)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <PrivacyNotice />
          </aside>
        </PageContainer>
      </section>
    </>
  );
}
