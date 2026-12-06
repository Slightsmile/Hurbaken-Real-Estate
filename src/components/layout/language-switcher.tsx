"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  tone?: "default" | "inverted";
  className?: string;
};

export function LanguageSwitcher({
  tone = "default",
  className,
}: LanguageSwitcherProps) {
  const t = useTranslations("nav");
  const currentLocale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchTo(locale: Locale) {
    if (locale === currentLocale) return;
    startTransition(() => {
      router.replace(pathname, { locale });
    });
  }

  const inverted = tone === "inverted";

  return (
    <nav
      aria-label={t("language")}
      aria-busy={isPending || undefined}
      className={cn(
        "flex items-center rounded-full p-0.5",
        inverted ? "bg-cream/12" : "bg-ink/8",
        className
      )}
    >
      {routing.locales.map((locale) => {
        const isCurrent = locale === currentLocale;
        return (
          <button
            key={locale}
            type="button"
            onClick={() => switchTo(locale)}
            lang={locale}
            aria-current={isCurrent ? "true" : undefined}
            className={cn(
              "cursor-pointer rounded-full px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] transition-all duration-300",
              isPending && !isCurrent && "opacity-50",
              isCurrent
                ? inverted
                  ? "bg-cream text-ink"
                  : "bg-ink text-cream"
                : inverted
                  ? "text-cream/60 hover:text-cream"
                  : "text-ink/50 hover:text-ink"
            )}
          >
            {locale.toUpperCase()}
          </button>
        );
      })}
    </nav>
  );
}
