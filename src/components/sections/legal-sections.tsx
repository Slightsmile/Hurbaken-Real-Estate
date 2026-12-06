import { useTranslations } from "next-intl";
import { Reveal } from "@/components/sections/reveal";

type LegalSectionsProps = {
  namespace: string;
  keys: readonly string[];
};

/**
 * Renders the numbered sections of a legal page. Bodies may contain
 * \n line breaks, which are preserved.
 */
export function LegalSections({ namespace, keys }: LegalSectionsProps) {
  const t = useTranslations();

  return (
    <div className="mx-auto max-w-3xl space-y-12">
      {keys.map((key, index) => (
        <Reveal key={key} delay={index * 0.02}>
          <section className="border-t border-hairline pt-8">
            <h2 className="text-[1.45rem] leading-snug text-ink">
              {t(`${namespace}.${key}.title`)}
            </h2>
            <p className="mt-4 whitespace-pre-line text-[0.95rem] leading-relaxed text-slate">
              {t(`${namespace}.${key}.body`)}
            </p>
          </section>
        </Reveal>
      ))}
    </div>
  );
}
