"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PageContainer } from "@/components/layout/page-container";
import { Reveal } from "@/components/sections/reveal";
import { photos, unsplashUrl, type PhotoKey } from "@/lib/images";
import { cn } from "@/lib/utils";

type Category = { key: string; photo: PhotoKey; meta: string };

const categories: Category[] = [
  { key: "apartments", photo: "apartmentsInterior", meta: "01" },
  { key: "multiFamily", photo: "multiFamilyTower", meta: "02" },
  { key: "portfolios", photo: "portfolioAerial", meta: "03" },
  { key: "mixedUse", photo: "mixedUseBlock", meta: "04" },
  { key: "houses", photo: "terracedHouses", meta: "05" },
];

/**
 * Horizontal card catalog: snap-scrolling rail with arrows and a live
 * index counter, mirroring the reference's "investment catalog" pattern.
 */
export function PropertyTypeSection() {
  const t = useTranslations("home.catalog");
  const tTypes = useTranslations("home.properties.types");
  const railRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);

  const scrollRail = useCallback((direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>("[data-card]");
    const amount = card ? card.offsetWidth + 24 : rail.clientWidth * 0.8;
    rail.scrollBy({ left: amount * direction, behavior: "smooth" });
  }, []);

  const onScroll = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>("[data-card]");
    if (!card) return;
    const step = card.offsetWidth + 24;
    setActive(
      Math.min(categories.length - 1, Math.max(0, Math.round(rail.scrollLeft / step)))
    );
  }, []);

  return (
    <section className="border-b border-hairline bg-cream py-20 sm:py-24 lg:py-28">
      <PageContainer wide>
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow flex items-center gap-3 text-slate">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />
                {t("eyebrow")}
                <span className="text-slate/50">· 05</span>
              </p>
              <h2 className="mt-6 max-w-xl text-[2.1rem] leading-[1.02] text-ink sm:text-[2.9rem] lg:text-[3.35rem]">
                {t("title")}
              </h2>
            </div>
            <div className="flex items-center gap-6">
              <p className="hidden max-w-xs text-[0.9rem] leading-relaxed text-slate md:block">
                {t("intro")}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollRail(-1)}
                  aria-label={t("dragHint")}
                  className="flex size-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail(1)}
                  aria-label={t("dragHint")}
                  className="flex size-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </PageContainer>

      <PageContainer wide>
        <div
          ref={railRef}
          onScroll={onScroll}
          className="no-scrollbar -mr-5 mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 pr-5 sm:-mr-8 sm:pr-8 lg:-mr-12 lg:pr-12"
        >
        {categories.map((category, index) => (
          <article
            key={category.key}
            data-card
            className="group w-[78vw] shrink-0 snap-start sm:w-[52vw] lg:w-[31rem]"
          >
            <Link
              href="/properties"
              className="block rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-ink/5">
                <Image
                  src={unsplashUrl(photos[category.photo], 1200, 900)}
                  alt={tTypes(`${category.key}.imageAlt`)}
                  fill
                  sizes="(min-width: 1024px) 31rem, 78vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.05]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-cream/92 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink backdrop-blur-sm">
                  {category.meta}
                </span>
                <span className="absolute bottom-4 right-4 flex size-10 items-center justify-center rounded-full bg-cream text-ink opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 px-1 pt-5">
                <h3 className="text-[1.35rem] leading-tight text-ink">
                  {tTypes(`${category.key}.title`)}
                </h3>
                <span className="shrink-0 text-[0.72rem] uppercase tracking-[0.14em] text-slate">
                  0{index + 1} / 0{categories.length}
                </span>
              </div>
              <p className="mt-2 max-w-md px-1 text-[0.92rem] leading-relaxed text-slate">
                {tTypes(`${category.key}.description`)}
              </p>
            </Link>
          </article>
        ))}
        <div aria-hidden="true" className="w-2 shrink-0 sm:w-6" />
        </div>
      </PageContainer>

      <PageContainer wide className="mt-8 flex items-center justify-between gap-6">
        <div
          className="flex items-center gap-1.5"
          role="group"
          aria-label={t("eyebrow")}
        >
          {categories.map((category, index) => (
            <span
              key={category.key}
              aria-hidden="true"
              className={cn(
                "h-1 rounded-full transition-all duration-500",
                index === active ? "w-7 bg-ink" : "w-3 bg-ink/20"
              )}
            />
          ))}
        </div>
        <span className="text-[0.72rem] uppercase tracking-[0.16em] text-slate tabular-nums">
          {String(active + 1).padStart(2, "0")} / {String(categories.length).padStart(2, "0")}
        </span>
      </PageContainer>
    </section>
  );
}
