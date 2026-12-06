import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { PageContainer } from "@/components/layout/page-container";

const exploreLinks = [
  { href: "/how-it-works", key: "howItWorks" },
  { href: "/properties", key: "properties" },
  { href: "/about", key: "about" },
  { href: "/faq", key: "faq" },
  { href: "/contact", key: "contact" },
] as const;

export async function Footer() {
  const t = await getTranslations("footer");
  const navT = await getTranslations("nav");
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden bg-ink text-cream">
      {/* Oversized brand statement */}
      <div className="border-b border-cream/10 pt-16 sm:pt-20">
        <PageContainer className="grid gap-12 pb-14 lg:grid-cols-[1fr_0.85fr] lg:items-end">
          <div>
            <Link
              href="/"
              className="inline-block rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              aria-label="Huurbaken"
            >
              <Logo tone="inverted" size="md" wordmarkHidden />
            </Link>
            <p className="mt-6 max-w-sm text-[0.98rem] leading-relaxed text-cream/60">
              {t("tagline")}
            </p>
          </div>
          <p className="text-[0.98rem] leading-relaxed text-cream/50 lg:max-w-xs lg:text-right">
            {t("rightNote")}
          </p>
        </PageContainer>
      </div>

      <PageContainer className="grid gap-12 py-14 md:grid-cols-[1.3fr_1fr_1fr] md:gap-8">
        <nav aria-label={t("navigationTitle")}>
          <h2 className="eyebrow text-gold">{t("navigationTitle")}</h2>
          <ul className="mt-6 space-y-3">
            {exploreLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group inline-flex items-center gap-1.5 text-[0.95rem] text-cream/70 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  {navT(item.key)}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 text-gold opacity-0 transition-all duration-300 group-hover:opacity-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t("legalTitle")}>
          <h2 className="eyebrow text-gold">{t("legalTitle")}</h2>
          <ul className="mt-6 space-y-3">
            <li>
              <Link
                href="/privacy"
                className="text-[0.95rem] text-cream/70 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                {t("privacy")}
              </Link>
            </li>
            <li>
              <Link
                href="/imprint"
                className="text-[0.95rem] text-cream/70 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                {t("imprint")}
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow text-gold">{t("languageTitle")}</h2>
          <div className="mt-6 w-fit">
            <LanguageSwitcher tone="inverted" />
          </div>
          <Link
            href="/sell-your-property"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-5 py-2.5 text-[0.88rem] font-medium text-ink transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            {navT("cta")}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </PageContainer>

      {/* Giant cropped wordmark */}
      <div className="relative select-none pb-2 pt-6">
        <p
          aria-hidden="true"
          className="translate-y-[0.12em] whitespace-nowrap text-center font-serif text-[19vw] leading-[0.78] tracking-[-0.05em] text-cream/[0.07]"
        >
          Huurbaken
        </p>
      </div>

      <div className="border-t border-cream/10">
        <PageContainer className="flex flex-col gap-2 py-6 text-[0.8rem] text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>{t("copyright", { year })}</p>
          <p className="tracking-[0.04em]">{t("legalNote")}</p>
        </PageContainer>
      </div>
    </footer>
  );
}
