"use client";

import type { ReactNode } from "react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  optionalHint?: string;
  className?: string;
  children: ReactNode;
};

/**
 * Accessible form field wrapper: label, control slot, and an
 * error message tied to the control via aria-describedby.
 */
export function Field({
  id,
  label,
  error,
  required,
  optionalHint,
  className,
  children,
}: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={id}>
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-1 text-gold">
            *
          </span>
        ) : null}
        {optionalHint ? (
          <span className="ml-2 text-xs font-normal text-slate">{optionalHint}</span>
        ) : null}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-[0.85rem] text-clay">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function fieldAria(id: string, error?: string) {
  return {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
  };
}
