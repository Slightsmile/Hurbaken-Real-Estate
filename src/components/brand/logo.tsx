import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  variant?: "horizontal" | "icon";
  tone?: "default" | "inverted";
  className?: string;
  /** Hide the wordmark from assistive technology when the context already names the brand. */
  wordmarkHidden?: boolean;
  size?: "sm" | "md" | "lg";
};

/**
 * Brand logo rendered from the supplied artwork in `public/`.
 * `logo-horizontal.png` is the trimmed dark mark; `-light` is the same
 * artwork recoloured for navy grounds. Both keep the gold window detail.
 */
const sources = {
  horizontal: {
    default: { src: "/logo-horizontal.png", width: 1110, height: 189 },
    inverted: { src: "/logo-horizontal-light.png", width: 1110, height: 189 },
  },
  icon: {
    default: { src: "/logo-icon.png", width: 163, height: 189 },
    inverted: { src: "/logo-icon-light.png", width: 163, height: 189 },
  },
} as const;

const heights: Record<NonNullable<LogoProps["size"]>, string> = {
  sm: "h-7",
  md: "h-8",
  lg: "h-10",
};

export function Logo({
  variant = "horizontal",
  tone = "default",
  className,
  wordmarkHidden = false,
  size = "md",
}: LogoProps) {
  const asset = sources[variant][tone];

  return (
    <Image
      src={asset.src}
      alt={wordmarkHidden ? "" : "Huurbaken"}
      aria-hidden={wordmarkHidden || undefined}
      width={asset.width}
      height={asset.height}
      priority
      className={cn(
        heights[size],
        "w-auto select-none",
        variant === "icon" && "aspect-[163/189] object-contain",
        className
      )}
    />
  );
}
