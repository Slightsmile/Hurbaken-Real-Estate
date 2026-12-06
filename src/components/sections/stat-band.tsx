import { cn } from "@/lib/utils";
import { Reveal } from "@/components/sections/reveal";

export type Stat = {
  value: string;
  label: string;
};

type StatBandProps = {
  stats: Stat[];
  className?: string;
  tone?: "default" | "inverted";
};

/**
 * Hairline stat row — oversized thin numerals over letter-spaced labels,
 * separated by rules. Used for process facts, not company credentials.
 */
export function StatBand({ stats, className, tone = "default" }: StatBandProps) {
  const inverted = tone === "inverted";

  return (
    <dl
      className={cn(
        "grid border-t sm:grid-cols-3",
        inverted ? "border-cream/20" : "border-ink/15",
        className
      )}
    >
      {stats.map((stat, index) => (
        <Reveal key={stat.label} delay={index * 0.06}>
          <div
            className={cn(
              "flex h-full flex-col gap-4 border-b py-8 sm:py-10",
              inverted ? "border-cream/20" : "border-ink/15",
              index < stats.length - 1 &&
                (inverted ? "sm:border-r sm:border-cream/20" : "sm:border-r sm:border-ink/15"),
              index === 0 ? "sm:pr-8" : "sm:px-8"
            )}
          >
            <dt
              className={cn(
                "text-[0.68rem] font-medium uppercase leading-relaxed tracking-[0.2em]",
                inverted ? "text-cream/55" : "text-slate"
              )}
            >
              {stat.label}
            </dt>
            <dd
              className={cn(
                "text-[4rem] font-light leading-[0.85] tracking-[-0.05em] tabular-nums sm:text-[4.6rem] lg:text-[5.25rem]",
                inverted ? "text-cream" : "text-ink",
                index === stats.length - 1 && !inverted && "text-ink/55"
              )}
            >
              {stat.value}
            </dd>
          </div>
        </Reveal>
      ))}
    </dl>
  );
}
