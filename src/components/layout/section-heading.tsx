import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
  tone?: "default" | "inverted";
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  as?: "h1" | "h2" | "h3";
  /** Section index shown as a small counter, e.g. "01". */
  index?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "default",
  align = "left",
  className,
  titleClassName,
  as: Tag = "h2",
  index,
}: SectionHeadingProps) {
  const inverted = tone === "inverted";

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <div
          className={cn(
            "flex items-center gap-3",
            align === "center" && "justify-center"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "size-1.5 rounded-full",
              inverted ? "bg-gold" : "bg-gold"
            )}
          />
          <p className={cn("eyebrow", inverted ? "text-cream/70" : "text-slate")}>
            {eyebrow}
          </p>
          {index ? (
            <span
              className={cn(
                "eyebrow tabular-nums",
                inverted ? "text-cream/40" : "text-slate/60"
              )}
            >
              {index}
            </span>
          ) : null}
        </div>
      ) : null}
      <Tag
        className={cn(
          "text-balance text-[2.15rem] leading-[1.02] sm:text-[2.9rem] lg:text-[3.35rem]",
          inverted ? "text-cream" : "text-ink",
          eyebrow && "mt-5",
          titleClassName
        )}
      >
        {title}
      </Tag>
      {intro ? (
        <p
          className={cn(
            "mt-6 max-w-xl text-[0.98rem] leading-relaxed",
            inverted ? "text-cream/65" : "text-slate",
            align === "center" && "mx-auto"
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
