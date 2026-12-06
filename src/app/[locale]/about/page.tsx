import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/layout/page-container";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/sections/reveal";
import { photos, unsplashUrl } from "@/lib/images";
import { pageAlternates } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumbs";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.about" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: pageAlternates("/about", locale),
  };
}

const approachKeys = [
  "direct",
  "longTerm",
  "communication",
  "tenancies",
  "discretion",
] as const;

export default async function AboutPage({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("aboutPage");

  return (
    <>
      <BreadcrumbJsonLd
        locale={locale}
        current={{ key: "about", path: "/about" }}
      />

      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        intro={t("hero.intro")}
        meta="05"
      />

      <section className="bg-cream-soft">
        <PageContainer wide className="py-14 sm:py-16">
          <Reveal>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] sm:aspect-[2.4/1]">
              <Image
                src={unsplashUrl(photos.staircaseGold, 2000, 900)}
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

      {/* Approach list */}
      <section className="bg-cream-soft pb-20 sm:pb-24 lg:pb-28">
        <PageContainer wide>
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-slate">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />
              {t("approach.eyebrow")}
            </p>
            <h2 className="mt-6 max-w-2xl text-[2rem] leading-[1.02] text-ink sm:text-[2.9rem]">
              {t("approach.title")}
            </h2>
          </Reveal>
          <ul className="mt-12 grid border-t border-ink/15 sm:grid-cols-2">
            {approachKeys.map((key, index) => (
              <li
                key={key}
                className="border-b border-ink/15 sm:border-r sm:odd:border-r sm:last:border-r-0 sm:[&:nth-child(2n)]:border-r-0"
              >
                <Reveal delay={index * 0.05} className="h-full">
                  <article className="flex h-full flex-col p-8 lg:p-10">
                    <span
                      aria-hidden="true"
                      className="text-[0.72rem] font-semibold tabular-nums tracking-[0.16em] text-gold"
                    >
                      0{index + 1}
                    </span>
                    <h3 className="mt-8 text-[1.3rem] leading-tight text-ink">
                      {t(`approach.items.${key}.title`)}
                    </h3>
                    <p className="mt-3 max-w-md text-[0.94rem] leading-relaxed text-slate">
                      {t(`approach.items.${key}.body`)}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </PageContainer>
      </section>

      {/* Guiding principle */}
      <section className="border-y border-hairline bg-ink text-cream">
        <PageContainer wide className="py-24 text-center sm:py-28">
          <Reveal>
            <blockquote className="mx-auto max-w-4xl">
              <p className="font-serif text-[1.9rem] leading-[1.2] text-cream sm:text-[2.7rem]">
                “{t("quote.text")}”
              </p>
              <footer className="mt-8 text-[0.72rem] uppercase tracking-[0.18em] text-gold">
                {t("quote.attribution")}
              </footer>
            </blockquote>
          </Reveal>
        </PageContainer>
      </section>

      {/* Closing */}
      <section className="bg-cream-soft">
        <PageContainer wide className="grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem]">
              <Image
                src={unsplashUrl(photos.terracedHouses, 1080, 810)}
                alt={t("hero.imageAlt")}
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-[2rem] leading-[1.02] text-ink sm:text-[2.7rem]">
              {t("closing.title")}
            </h2>
            <p className="mt-6 max-w-lg text-[1rem] leading-relaxed text-slate">
              {t("closing.body")}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/sell-your-property">
                  {t("closing.cta")}
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/how-it-works">{t("closing.secondary")}</Link>
              </Button>
            </div>
          </Reveal>
        </PageContainer>
      </section>
    </>
  );
}
