export type FaqEntry = {
  /** Message key within the `faqPage.items` namespace, e.g. "tenants". */
  key: string;
  namespace: string;
};

export const faqEntries: FaqEntry[] = [
  { key: "tenants", namespace: "faqPage.items.tenants" },
  { key: "types", namespace: "faqPage.items.types" },
  { key: "inherited", namespace: "faqPage.items.inherited" },
  { key: "binding", namespace: "faqPage.items.binding" },
  { key: "information", namespace: "faqPage.items.information" },
  { key: "assessment", namespace: "faqPage.items.assessment" },
  { key: "multiple", namespace: "faqPage.items.multiple" },
  { key: "confidentiality", namespace: "faqPage.items.confidentiality" },
  { key: "duration", namespace: "faqPage.items.duration" },
  { key: "afterSubmission", namespace: "faqPage.items.afterSubmission" },
  { key: "renovation", namespace: "faqPage.items.renovation" },
  { key: "documents", namespace: "faqPage.items.documents" },
];

/** Subset used for the homepage FAQ preview. */
export const faqPreviewKeys = [
  "tenants",
  "binding",
  "types",
  "information",
  "duration",
  "confidentiality",
];
