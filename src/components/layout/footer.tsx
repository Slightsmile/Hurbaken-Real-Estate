import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/brand/logo";
import { PageContainer } from "@/components/layout/page-container";
import { socialLinks } from "@/lib/social";

const exploreLinks = [
  { href: "/how-it-works", key: "howItWorks" },
  { href: "/properties", key: "properties" },
  { href: "/about", key: "about" },
  { href: "/faq", key: "faq" },
  { href: "/contact", key: "contact" },
] as const;

const legalLinks = [
  { href: "/privacy", key: "privacy" },
  { href: "/imprint", key: "imprint" },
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
      <PageContainer
        wide
        className="relative z-10 grid gap-12 py-16 sm:py-20 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.7fr_1fr] lg:gap-12"
      >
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
          <p className="mt-4 max-w-sm text-[0.88rem] leading-relaxed text-cream/40">
            {t("rightNote")}
          </p>
        </div>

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
            {legalLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[0.95rem] text-cream/70 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow text-gold">{t("contactTitle")}</h2>
          <address className="mt-6 not-italic">
            <p className="text-[0.95rem] leading-relaxed text-cream/70">
              <span className="block">{t("addressLine1")}</span>
              <span className="block">{t("addressLine2")}</span>
            </p>
            <a
              href={`tel:${t("phoneHref")}`}
              className="mt-4 inline-block text-[0.95rem] text-cream/70 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              {t("phone")}
            </a>
          </address>
          <div className="mt-7 flex items-center gap-2">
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
        <PageContainer wide className="py-6 text-[0.8rem] text-cream/45">
          <p>{t("copyright", { year })}</p>
        </PageContainer>
      </div>
    </footer>
  );
}
