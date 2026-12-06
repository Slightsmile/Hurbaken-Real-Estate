import { cn } from "@/lib/utils";

type LogoProps = {
  variant?: "horizontal" | "icon";
  tone?: "default" | "inverted" | "mono";
  className?: string;
  /** Hide the wordmark from assistive technology when the context already names the brand. */
  wordmarkHidden?: boolean;
  size?: "sm" | "md" | "lg";
};

const strokeByTone: Record<NonNullable<LogoProps["tone"]>, string> = {
  default: "#0f1a2b",
  inverted: "#f4f0e6",
  mono: "#0f1a2b",
};

const markSize: Record<NonNullable<LogoProps["size"]>, string> = {
  sm: "h-7 w-7",
  md: "h-9 w-9",
  lg: "h-11 w-11",
};

const wordSize: Record<NonNullable<LogoProps["size"]>, string> = {
  sm: "text-[1.28rem]",
  md: "text-[1.6rem]",
  lg: "text-[1.95rem]",
};

export function LogoMark({
  tone = "default",
  className,
}: {
  tone?: NonNullable<LogoProps["tone"]>;
  className?: string;
}) {
  const stroke = strokeByTone[tone];
  const windowFill = tone === "mono" ? "#0f1a2b" : "#c7a77a";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M10 58V30L32 12L54 30V58"
        stroke={stroke}
        strokeWidth="9"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <path
        d="M19 45L32 34L45 45"
        stroke={stroke}
        strokeWidth="9"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <rect x="25" y="45" width="6" height="6" fill={windowFill} />
      <rect x="33" y="45" width="6" height="6" fill={windowFill} />
      <rect x="25" y="53" width="6" height="6" fill={windowFill} />
      <rect x="33" y="53" width="6" height="6" fill={windowFill} />
    </svg>
  );
}

export function Logo({
  variant = "horizontal",
  tone = "default",
  className,
  wordmarkHidden = false,
  size = "md",
}: LogoProps) {
  if (variant === "icon") {
    return <LogoMark tone={tone} className={cn(markSize[size], className)} />;
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark tone={tone} className={cn(markSize[size], "shrink-0")} />
      <span
        aria-hidden={wordmarkHidden || undefined}
        className={cn(
          "font-serif leading-none tracking-[-0.01em]",
          wordSize[size],
          tone === "inverted" ? "text-cream" : "text-ink"
        )}
      >
        Huurbaken
      </span>
    </span>
  );
}
