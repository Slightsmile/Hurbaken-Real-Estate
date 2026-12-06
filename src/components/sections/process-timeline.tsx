import type { ReactNode } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { Reveal } from "@/components/sections/reveal";
import { cn } from "@/lib/utils";

export type ProcessStep = {
  number: string;
  title: string;
  body: string;
};

type ProcessTimelineProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  steps: ProcessStep[];
  after?: ReactNode;
  tone?: "default" | "inverted";
};

/**
 * Numbered editorial process — oversized step numerals, generous rules,
 * no cards or icons.
 */
export function ProcessTimeline({
  eyebrow,
  title,
  intro,
  steps,
  after,
  tone = "default",
}: ProcessTimelineProps) {
  const inverted = tone === "inverted";

  return (
    <section
      className={cn(inverted ? "bg-ink text-cream" : "bg-cream-soft")}
    >
      <PageContainer wide className="py-20 sm:py-24 lg:py-32">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p
                className={cn(
                  "eyebrow flex items-center gap-3",
                  inverted ? "text-cream/60" : "text-slate"
                )}
              >
                <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />
                {eyebrow}
              </p>
              <h2
                className={cn(
                  "mt-6 max-w-2xl text-[2.1rem] leading-[1.02] sm:text-[2.9rem] lg:text-[3.35rem]",
                  inverted ? "text-cream" : "text-ink"
                )}
              >
                {title}
              </h2>
            </div>
            {intro ? (
              <p
                className={cn(
                  "max-w-sm text-[0.95rem] leading-relaxed lg:pb-2",
                  inverted ? "text-cream/60" : "text-slate"
                )}
              >
                {intro}
              </p>
            ) : null}
          </div>
        </Reveal>

        <ol
          className={cn(
            "mt-14 grid border-t sm:grid-cols-2 lg:grid-cols-3",
            inverted ? "border-cream/15" : "border-ink/15"
          )}
        >
          {steps.map((step, index) => (
            <li
              key={step.number}
              className={cn(
                "border-b sm:border-r",
                inverted
                  ? "border-cream/15"
                  : "border-ink/15",
                index === steps.length - 1 && "sm:border-r-0"
              )}
            >
              <Reveal delay={index * 0.07} className="h-full">
                <div className="flex h-full flex-col p-8 lg:p-10">
                  <div className="flex items-baseline justify-between">
                    <span
                      className={cn(
                        "text-[0.72rem] font-semibold tabular-nums tracking-[0.16em]",
                        inverted ? "text-gold" : "text-gold"
                      )}
                    >
                      {step.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-px w-8",
                        inverted ? "bg-cream/25" : "bg-ink/20"
                      )}
                    />
                  </div>
                  <h3
                    className={cn(
                      "mt-10 text-[1.4rem] leading-tight lg:text-[1.55rem]",
                      inverted ? "text-cream" : "text-ink"
                    )}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-3 text-[0.94rem] leading-relaxed",
                      inverted ? "text-cream/65" : "text-slate"
                    )}
                  >
                    {step.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        {after ? <div className="mt-12">{after}</div> : null}
      </PageContainer>
    </section>
  );
}
