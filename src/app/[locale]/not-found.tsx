import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/layout/page-container";

export default async function LocaleNotFound() {
  const t = await getTranslations("notFoundPage");

  return (
    <PageContainer
      wide
      className="flex min-h-[100svh] flex-col items-center justify-center py-32 text-center"
    >
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold">
        404
      </p>
      <h1 className="mt-6 max-w-2xl text-balance text-[2.4rem] leading-[1] text-ink sm:text-[3.4rem]">
        {t("title")}
      </h1>
      <p className="mt-6 max-w-lg text-[1rem] leading-relaxed text-slate">
        {t("body")}
      </p>
      <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link href="/">{t("cta")}</Link>
        </Button>
        <Button asChild size="lg" variant="secondary">
          <Link href="/faq">{t("secondary")}</Link>
        </Button>
      </div>
    </PageContainer>
  );
}
