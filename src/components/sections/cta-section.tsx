import Image from "next/image";
import type { ReactNode } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { Reveal } from "@/components/sections/reveal";
import { cn } from "@/lib/utils";

type CTASectionProps = {
  title: string;
  support?: string;
  actions?: ReactNode;
  note?: string;
  /** Optional full-bleed background image for the conversion band. */
  imageSrc?: string;
  imageAlt?: string;
  tone?: "forest" | "paper";
  className?: string;
};

/**
 * Full-bleed conversion band over photography with a deep navy wash.
 */
export function CTASection({
  title,
  support,
  actions,
  note,
  imageSrc,
  imageAlt,
  tone = "forest",
  className,
}: CTASectionProps) {
  const dark = tone === "forest";

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden",
        dark ? "bg-ink-deep text-cream" : "bg-cream-soft",
        className
      )}
    >
      {imageSrc ? (
        <>
          <Image
            src={imageSrc}
            alt={imageAlt ?? ""}
            fill
            sizes="100vw"
            className="-z-10 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-ink-deep/78" />
        </>
      ) : null}

      <PageContainer wide className="relative py-24 text-center sm:py-28 lg:py-32">
        <Reveal>
          <h2
            className={cn(
              "mx-auto max-w-4xl text-balance text-[2.3rem] leading-[0.98] sm:text-[3.4rem] lg:text-[4.2rem]",
              dark ? "text-cream" : "text-ink"
            )}
          >
            {title}
          </h2>
          {support ? (
            <p
              className={cn(
                "mx-auto mt-7 max-w-xl text-[1rem] leading-relaxed",
                dark ? "text-cream/70" : "text-slate"
              )}
            >
              {support}
            </p>
          ) : null}
          {actions ? (
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {actions}
            </div>
          ) : null}
          {note ? (
            <p
              className={cn(
                "mt-7 text-[0.72rem] uppercase tracking-[0.18em]",
                dark ? "text-cream/40" : "text-slate"
              )}
            >
              {note}
            </p>
          ) : null}
        </Reveal>
      </PageContainer>
    </section>
  );
}
