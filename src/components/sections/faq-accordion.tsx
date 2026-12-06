"use client";

import { useTranslations } from "next-intl";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FaqEntry } from "@/lib/faq";

type FAQAccordionProps = {
  entries: FaqEntry[];
  /** Restrict to the given entry keys, in that order (e.g. homepage preview). */
  limit?: string[];
  className?: string;
};

export function FAQAccordion({ entries, limit, className }: FAQAccordionProps) {
  const t = useTranslations();
  const shown = limit
    ? limit
        .map((key) => entries.find((entry) => entry.key === key))
        .filter((entry): entry is FaqEntry => Boolean(entry))
    : entries;

  return (
    <Accordion type="single" collapsible className={className}>
      {shown.map((entry) => (
        <AccordionItem key={entry.key} value={entry.key}>
          <AccordionTrigger>
            <span className="max-w-3xl text-balance">
              {t(`${entry.namespace}.question`)}
            </span>
          </AccordionTrigger>
          <AccordionContent>{t(`${entry.namespace}.answer`)}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
