"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { photos, unsplashUrl } from "@/lib/images";

/**
 * Cinematic full-bleed hero: media-led, oversized display type,
 * gentle scroll parallax and a quiet scroll cue.
 */
export function HeroSection() {
  const t = useTranslations("home.hero");
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-deep text-cream"
    >
      {/* Media layer */}
      <motion.div
        style={reduceMotion ? undefined : { y: imageY }}
        className="absolute inset-0 -z-10 h-[112%] w-full"
      >
        <Image
          src={unsplashUrl(photos.heroApartments, 2000, 1400)}
          alt={t("imageAlt")}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/70 via-ink-deep/25 to-ink-deep/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-deep/60 via-transparent to-transparent" />
      </motion.div>

      <motion.div
        style={
          reduceMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        className="relative flex flex-1 flex-col justify-end"
      >
        <div className="mx-auto w-full max-w-[1560px] px-5 pb-16 pt-32 sm:px-8 sm:pb-20 lg:px-12">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="eyebrow flex items-center gap-3 text-cream/70"
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />
            {t("eyebrow")}
          </motion.p>

          <h1 className="mt-6 max-w-[90rem] font-serif font-normal">
            <span className="block overflow-hidden">
              <motion.span
                initial={reduceMotion ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, ease, delay: 0.08 }}
                className="block text-[13vw] leading-[0.88] tracking-[-0.045em] text-cream sm:text-[9.4vw] lg:text-[7.4vw]"
              >
                {t("headline1")}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={reduceMotion ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, ease, delay: 0.18 }}
                className="block text-[13vw] leading-[0.88] tracking-[-0.045em] text-cream/55 sm:text-[9.4vw] lg:text-[7.4vw]"
              >
                {t("headline2")}
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.42 }}
            className="mt-8 flex flex-col gap-8 border-t border-cream/15 pt-8 sm:flex-row sm:items-end sm:justify-between"
          >
            <div className="max-w-xl">
              <p className="text-[1rem] leading-relaxed text-cream/75">
                {t("support")}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" variant="cream">
                  <Link href="/sell-your-property">
                    {t("primaryCta")}
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="ghostLight">
                  <Link href="/how-it-works">{t("secondaryCta")}</Link>
                </Button>
              </div>
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.8rem] text-cream/60 sm:max-w-[15rem] sm:flex-col sm:gap-y-2.5">
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1 rounded-full bg-gold" />
                {t("reassurance.direct")}
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1 rounded-full bg-gold" />
                {t("reassurance.tenants")}
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1 rounded-full bg-gold" />
                {t("reassurance.personal")}
              </li>
            </ul>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom rail */}
      <div className="relative mx-auto flex w-full max-w-[1560px] items-center justify-between gap-4 px-5 pb-6 text-[0.7rem] uppercase tracking-[0.18em] text-cream/45 sm:px-8 lg:px-12">
        <span className="hidden sm:inline">{t("reassurance.tenants")}</span>
        <span className="flex items-center gap-2">
          <ArrowDown
            aria-hidden="true"
            className="size-3.5 animate-scroll-cue text-gold"
          />
          {t("scroll")}
        </span>
        <span className="text-right">{t("reassurance.direct")}</span>
      </div>
    </section>
  );
}
