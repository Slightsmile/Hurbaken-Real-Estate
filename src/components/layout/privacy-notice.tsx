"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * Privacy notice with an inline link to the privacy policy.
 * Rendered client-side so the rich-text formatter can compose the link.
 */
export function PrivacyNotice({ className }: { className?: string }) {
  const t = useTranslations("contactPage");

  return (
    <p className={cn("text-[0.84rem] leading-relaxed text-slate", className)}>
      {t.rich("privacyNotice", {
        link: (chunks) => (
          <Link
            href="/privacy"
            className="underline decoration-gold decoration-1 underline-offset-4 transition-colors hover:text-ink"
          >
            {chunks}
          </Link>
        ),
      })}
    </p>
  );
}
