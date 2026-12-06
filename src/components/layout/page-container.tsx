import { cn } from "@/lib/utils";

type PageContainerProps = React.ComponentProps<"div"> & {
  /** Widen the shell for editorial full-bleed rows. */
  wide?: boolean;
};

export function PageContainer({
  className,
  wide = false,
  ...props
}: PageContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-12",
        wide ? "max-w-[1560px]" : "max-w-[1320px]",
        className
      )}
      {...props}
    />
  );
}
