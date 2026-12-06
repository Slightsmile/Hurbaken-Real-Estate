import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-12 w-full rounded-2xl border border-hairline bg-white/60 px-4 text-[0.95rem] text-ink placeholder:text-slate/70 transition-colors duration-200 hover:border-slate/50 focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-clay aria-invalid:focus-visible:outline-clay",
        className
      )}
      {...props}
    />
  );
}

export { Input };
