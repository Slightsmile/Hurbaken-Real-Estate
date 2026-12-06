import type { ReactNode } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { Reveal } from "@/components/sections/reveal";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
  children?: ReactNode;
  className?: string;
  /** Small right-hand meta line, reference-style. */
  meta?: string;
};

/**
 * Shared interior-page hero: clears the floating nav, oversized display
 * title, quiet lede, optional actions.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
  className,
  meta,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "border-b border-hairline bg-cream-soft pb-14 pt-32 sm:pb-16 sm:pt-36 lg:pt-40",
        className
      )}
    >
      <PageContainer wide>
        <Reveal>
          <div className="flex items-center gap-3">
            {eyebrow ? (
              <p className="eyebrow flex items-center gap-3 text-slate">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />
                {eyebrow}
              </p>
            ) : null}
            {meta ? (
              <span className="text-[0.72rem] uppercase tracking-[0.18em] text-slate/60">
                {meta}
              </span>
            ) : null}
          </div>
          <h1 className="mt-7 max-w-4xl text-balance text-[2.5rem] leading-[0.98] text-ink sm:text-[3.4rem] lg:text-[4.1rem]">
            {title}
          </h1>
          {intro ? (
            <p className="mt-7 max-w-2xl text-[1.02rem] leading-relaxed text-slate">
              {intro}
            </p>
          ) : null}
          {children ? <div className="mt-9">{children}</div> : null}
        </Reveal>
      </PageContainer>
    </section>
  );
}
