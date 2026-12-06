import Image from "next/image";
import type { ReactNode } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { Reveal } from "@/components/sections/reveal";
import { cn } from "@/lib/utils";

type EditorialImageSectionProps = {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  imageSrc: string;
  imageAlt: string;
  imagePriority?: boolean;
  imageSide?: "left" | "right";
  tone?: "default" | "surface" | "inverted";
  className?: string;
  imageClassName?: string;
  /** Optional small paragraph set beside the title (reference-style lede). */
  lede?: string;
};

/**
 * Editorial split row — rounded photographic panel beside a typographic
 * column with a fine gold rule, in the reference's calm spacing rhythm.
 */
export function EditorialImageSection({
  eyebrow,
  title,
  children,
  imageSrc,
  imageAlt,
  imagePriority = false,
  imageSide = "right",
  tone = "default",
  className,
  imageClassName,
  lede,
}: EditorialImageSectionProps) {
  const surface = tone === "surface";
  const inverted = tone === "inverted";

  return (
    <section
      className={cn(
        inverted ? "bg-ink text-cream" : surface ? "bg-cream" : "bg-cream-soft",
        className
      )}
    >
      <PageContainer wide className="grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <Reveal className={cn(imageSide === "left" && "lg:order-first")}>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem]">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              priority={imagePriority}
              sizes="(min-width: 1024px) 46vw, 100vw"
              className={cn("object-cover", imageClassName)}
            />
          </div>
          {lede ? (
            <p
              className={cn(
                "mt-4 max-w-sm text-[0.8rem] leading-relaxed",
                inverted ? "text-cream/45" : "text-slate"
              )}
            >
              {lede}
            </p>
          ) : null}
        </Reveal>

        <Reveal
          delay={0.08}
          className={cn(imageSide === "left" ? "lg:order-last" : undefined)}
        >
          {eyebrow ? (
            <p
              className={cn(
                "eyebrow flex items-center gap-3",
                inverted ? "text-cream/60" : "text-slate"
              )}
            >
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              {eyebrow}
            </p>
          ) : null}
          <h2
            className={cn(
              "text-balance text-[2rem] leading-[1.04] sm:text-[2.6rem]",
              inverted ? "text-cream" : "text-ink",
              eyebrow && "mt-6"
            )}
          >
            {title}
          </h2>
          <div
            className={cn(
              "mt-7 space-y-4 text-[0.98rem] leading-relaxed",
              inverted ? "text-cream/70" : "text-slate"
            )}
          >
            {children}
          </div>
        </Reveal>
      </PageContainer>
    </section>
  );
}
