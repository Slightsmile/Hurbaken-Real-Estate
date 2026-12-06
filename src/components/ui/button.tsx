import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-[0.9rem] font-medium tracking-[-0.01em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-300",
  {
    variants: {
      variant: {
        primary:
          "bg-ink text-cream hover:bg-ink-soft active:bg-ink-deep",
        cream: "bg-cream text-ink hover:bg-sand active:bg-sand-deep",
        ghostLight:
          "border border-cream/35 bg-transparent text-cream backdrop-blur-sm hover:border-cream hover:bg-cream hover:text-ink",
        secondary:
          "border border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-cream",
        gold: "bg-gold text-ink-deep hover:bg-gold/90",
        link: "h-auto gap-1.5 p-0 text-ink underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-[0.82rem]",
        md: "h-11 px-6",
        lg: "h-[3.25rem] px-8 text-[0.95rem]",
        xl: "h-14 px-9 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
