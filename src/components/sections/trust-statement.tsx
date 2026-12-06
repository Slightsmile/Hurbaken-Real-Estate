import Image from "next/image";
import { useTranslations } from "next-intl";
import { PageContainer } from "@/components/layout/page-container";
import { Reveal } from "@/components/sections/reveal";
import { StatBand } from "@/components/sections/stat-band";
import { photos, unsplashUrl } from "@/lib/images";

const pointKeys = ["one", "two", "three", "four"] as const;

/**
 * Mission / statement row — a large editorial pull-quote beside composed
 * photography, with a quiet numbered list underneath.
 */
export function TrustStatement() {
  const t = useTranslations("home.trust");

  return (
    <section className="border-b border-hairline bg-cream-soft">
      <PageContainer wide className="grid gap-14 py-20 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:py-32">
        <div>
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-slate">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />
              {t("eyebrow")}
            </p>
            <h2 className="mt-6 max-w-2xl text-[2.1rem] leading-[1.02] text-ink sm:text-[2.7rem] lg:text-[3.15rem]">
              {t("title")}
            </h2>
          </Reveal>

          <Reveal delay={0.06}>
            <p className="mt-10 max-w-xl text-[1.12rem] leading-relaxed text-ink/80">
              {t("paragraph1")}
            </p>
            <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-slate">
              {t("paragraph2")}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <ul className="mt-12 grid gap-x-10 gap-y-0 sm:grid-cols-2">
              {pointKeys.map((key, index) => (
                <li
                  key={key}
                  className="flex items-baseline gap-4 border-t border-hairline py-5"
                >
                  <span
                    aria-hidden="true"
                    className="text-[0.72rem] font-medium tabular-nums tracking-[0.14em] text-gold"
                  >
                    0{index + 1}
                  </span>
                  <span className="text-[0.95rem] font-medium text-ink">
                    {t(`points.${key}`)}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.16}>
            <StatBand
              className="mt-14"
              stats={[
                {
                  value: t("stats.steps.value"),
                  label: t("stats.steps.label"),
                },
                {
                  value: t("stats.contact.value"),
                  label: t("stats.contact.label"),
                },
                {
                  value: t("stats.categories.value"),
                  label: t("stats.categories.label"),
                },
              ]}
            />
          </Reveal>
        </div>

        <Reveal delay={0.08} className="relative lg:pt-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem]">
            <Image
              src={unsplashUrl(photos.staircaseGold, 900, 1125)}
              alt={t("imageAlt")}
              fill
              sizes="(min-width: 1024px) 34vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-4 max-w-xs text-[0.8rem] leading-relaxed text-slate">
            {t("caption")}
          </p>
        </Reveal>
      </PageContainer>
    </section>
  );
}
