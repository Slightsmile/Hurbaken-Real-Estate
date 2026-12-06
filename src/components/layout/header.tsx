"use client";

import { useEffect, useState } from "react";
import { Menu, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", key: "home" },
  { href: "/how-it-works", key: "howItWorks" },
  { href: "/properties", key: "properties" },
  { href: "/about", key: "about" },
  { href: "/faq", key: "faq" },
  { href: "/contact", key: "contact" },
] as const;

/**
 * Floating island navigation — a detached pill that hovers over the page,
 * expands on scroll, and carries the language pair plus the primary CTA.
 */
export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Only the homepage opens on a dark, full-bleed hero. Every other page
  // has a light ground, so the island must be solid from the first pixel.
  const isHome = pathname === "/";
  const solid = isScrolled || !isHome;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-3 sm:px-6 sm:pt-5">
      <div
        className={cn(
          "pointer-events-auto relative flex w-full max-w-[1320px] items-center justify-between gap-4 rounded-full border transition-all duration-500 ease-out-expo",
          solid
            ? "border-ink/10 bg-cream/92 px-3 py-2 shadow-[0_10px_40px_-12px_rgba(10,20,33,0.28)] backdrop-blur-xl sm:px-4"
            : "border-cream/15 bg-ink/10 px-3 py-2 backdrop-blur-md sm:px-4"
        )}
      >
        <Link
          href="/"
          className="shrink-0 rounded-full px-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          aria-label="Huurbaken"
        >
          <Logo
            tone={solid ? "default" : "inverted"}
            size="sm"
            wordmarkHidden
          />
        </Link>

        <nav
          aria-label={t("home")}
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 lg:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "rounded-full px-3 py-2 text-[0.82rem] font-medium tracking-[-0.005em] transition-colors duration-200 xl:px-3.5 xl:text-[0.84rem]",
                solid
                  ? isActive(item.href)
                    ? "bg-ink text-cream"
                    : "text-ink/65 hover:text-ink"
                  : isActive(item.href)
                    ? "bg-cream text-ink"
                    : "text-cream/75 hover:text-cream"
              )}
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <LanguageSwitcher
            tone={solid ? "default" : "inverted"}
            className="hidden sm:flex"
          />
          <Button
            asChild
            size="sm"
            variant={solid ? "primary" : "cream"}
            className="hidden h-10 rounded-full px-5 sm:inline-flex"
          >
            <Link href="/sell-your-property">
              {t("cta")}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className={cn(
                  "inline-flex size-10 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:hidden",
                  solid
                    ? "text-ink hover:bg-sand"
                    : "text-cream hover:bg-cream/15"
                )}
                aria-label={t("openMenu")}
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle className="sr-only">{t("openMenu")}</SheetTitle>
              <div className="flex h-full flex-col overflow-y-auto px-7 pb-10 pt-6">
                <Link
                  href="/"
                  aria-label="Huurbaken"
                  onClick={() => setMenuOpen(false)}
                >
                  <Logo />
                </Link>
                <nav
                  aria-label={t("home")}
                  className="mt-10 flex flex-col border-t border-hairline"
                >
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between border-b border-hairline py-4 text-[1.75rem] tracking-[-0.03em] transition-colors",
                        isActive(item.href)
                          ? "text-ink"
                          : "text-ink/55 hover:text-ink"
                      )}
                    >
                      {t(item.key)}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-5 text-gold"
                      />
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto flex flex-col gap-6 pt-10">
                  <LanguageSwitcher />
                  <Button asChild size="lg" className="w-full">
                    <Link
                      href="/sell-your-property"
                      onClick={() => setMenuOpen(false)}
                    >
                      {t("cta")}
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
