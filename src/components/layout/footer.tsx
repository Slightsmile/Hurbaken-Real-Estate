import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { PageContainer } from "@/components/layout/page-container";
import { socialLinks } from "@/lib/social";

const exploreLinks = [
  { href: "/how-it-works", key: "howItWorks" },
  { href: "/properties", key: "properties" },
  { href: "/about", key: "about" },
  { href: "/faq", key: "faq" },
  { href: "/contact", key: "contact" },
] as const;

function SocialIcon({ name }: { name: string }) {
  if (name === "facebook") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
        <path d="M14 8.5V6.8c0-.8.2-1.2 1.4-1.2H17V2.9c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v1.9H8.6V12h2.5v9h3.4v-9h2.5l.4-3.5H14z" />
      </svg>
    );
  }
  if (name === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
        className="size-4"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="3.6" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
      <path d="M6.4 8.9H3.2V21h3.2V8.9zM4.8 7.4a1.9 1.9 0 100-3.8 1.9 1.9 0 000 3.8zM21 14.3c0-3.2-1.7-4.7-4-4.7-1.8 0-2.6 1-3.1 1.7V8.9h-3.2V21h3.2v-6.5c0-1.7.6-2.6 2-2.6 1.3 0 1.9.9 1.9 2.6V21H21v-6.7z" />
    </svg>
  );
}

export async function Footer() {
  const t = await getTranslations("footer");
  const navT = await getTranslations("nav");
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden bg-ink text-cream">
      {/* Oversized brand statement */}
      <div className="border-b border-cream/10 pt-16 sm:pt-20">
        <PageContainer wide className="grid gap-12 pb-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <Link
              href="/"
              className="inline-block rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              aria-label="Huurbaken"
            >
              <Logo tone="inverted" size="md" wordmarkHidden />
            </Link>
            <p className="mt-7 max-w-sm text-[1rem] leading-relaxed text-cream/60">
              {t("tagline")}
            </p>
          </div>
          <div className="lg:text-right">
            <p className="text-[1rem] leading-relaxed text-cream/50 lg:ml-auto lg:max-w-xs">
              {t("rightNote")}
            </p>
            <div className="mt-8 flex items-center gap-2 lg:justify-end">
              {socialLinks.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex size-10 items-center justify-center rounded-full border border-cream/20 text-cream/70 transition-colors duration-200 hover:border-cream hover:bg-cream hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <SocialIcon name={social.key} />
                </a>
              ))}
            </div>
          </div>
        </PageContainer>
      </div>

      <PageContainer wide className="relative z-10 grid gap-12 py-14 md:grid-cols-[1.3fr_1fr_1fr] md:gap-8">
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
                    className="size-3.5 text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100"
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

      {/* Giant cropped wordmark — decorative, sits behind the content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 select-none overflow-hidden"
      >
        <p className="translate-y-[0.16em] whitespace-nowrap text-center font-serif text-[19vw] leading-[0.72] tracking-[-0.05em] text-cream/[0.06]">
          Huurbaken
        </p>
      </div>

      <div className="relative z-10 border-t border-cream/10">
        <PageContainer wide className="flex flex-col gap-2 py-6 text-[0.8rem] text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>{t("copyright", { year })}</p>
          <p className="tracking-[0.04em]">{t("legalNote")}</p>
        </PageContainer>
      </div>
    </footer>
  );
}
