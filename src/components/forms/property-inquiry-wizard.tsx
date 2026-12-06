"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useForm, type FieldError, type Path } from "react-hook-form";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Check, PenLine } from "lucide-react";
import type { ZodType } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { Field, fieldAria } from "@/components/forms/form-field";
import { propertyInquirySchema } from "@/schemas/inquiry";
import { submitPropertyInquiry } from "@/actions/inquiry";
import { Link } from "@/i18n/navigation";

/* ------------------------------------------------------------------ */
/* Types, options and step definitions                                 */
/* ------------------------------------------------------------------ */

const countryOpts = ["de", "nl", "be", "at", "other"] as const;
const propertyTypeOpts = [
  "apartmentBuilding",
  "multiFamilyHouse",
  "rentedHouse",
  "rentedApartment",
  "portfolio",
  "mixedUse",
] as const;
const occupancyOpts = ["fullyRented", "partiallyRented", "vacant"] as const;
const renovationOpts = [
  "renovated",
  "partiallyRenovated",
  "needsRenovation",
  "original",
  "unsure",
] as const;
const propertyCountOpts = [
  "one",
  "twoToFour",
  "fiveToTen",
  "moreThanTen",
] as const;
const contactMethodOpts = ["email", "phone"] as const;
const reasonOpts = [
  "inherited",
  "retirement",
  "simplifying",
  "relocation",
  "financial",
  "other",
] as const;
const timelineOpts = ["asap", "sixMonths", "oneYear", "flexible"] as const;

type Enum<T extends readonly string[]> = T[number] | "";

export type WizardValues = {
  company: string;
  country: Enum<typeof countryOpts>;
  postalCode: string;
  city: string;
  street: string;
  propertyType: Enum<typeof propertyTypeOpts>;
  units: string;
  area: string;
  occupancy: Enum<typeof occupancyOpts>;
  constructionYear: string;
  renovation: Enum<typeof renovationOpts>;
  propertyCount: Enum<typeof propertyCountOpts>;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  contactMethod: Enum<typeof contactMethodOpts>;
  reason: Enum<typeof reasonOpts>;
  timeline: Enum<typeof timelineOpts>;
  message: string;
  consent: boolean;
};

const defaultValues: WizardValues = {
  company: "",
  country: "",
  postalCode: "",
  city: "",
  street: "",
  propertyType: "",
  units: "",
  area: "",
  occupancy: "",
  constructionYear: "",
  renovation: "",
  propertyCount: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  contactMethod: "",
  reason: "",
  timeline: "",
  message: "",
  consent: false,
};

const stepKeys = ["location", "details", "owner", "additional", "review"] as const;
type StepKey = (typeof stepKeys)[number];

const stepFields: Record<StepKey, Path<WizardValues>[]> = {
  location: ["country", "postalCode", "city"],
  details: ["propertyType", "units", "area", "occupancy"],
  owner: ["firstName", "lastName", "email", "phone", "contactMethod"],
  additional: ["reason", "timeline", "message"],
  review: ["consent"],
};

const stepSchemas: Record<StepKey, ZodType> = {
  location: propertyInquirySchema.pick({
    country: true,
    postalCode: true,
    city: true,
  }),
  details: propertyInquirySchema.pick({
    propertyType: true,
    units: true,
    area: true,
    occupancy: true,
  }),
  owner: propertyInquirySchema.pick({
    firstName: true,
    lastName: true,
    email: true,
    phone: true,
    contactMethod: true,
  }),
  additional: propertyInquirySchema.pick({
    reason: true,
    timeline: true,
    message: true,
  }),
  review: propertyInquirySchema.pick({ consent: true }),
};

/* ------------------------------------------------------------------ */
/* Small presentational helpers                                        */
/* ------------------------------------------------------------------ */

function FormProgress({
  current,
  labels,
  stepLabel,
}: {
  current: number;
  labels: string[];
  stepLabel: string;
}) {
  const value = ((current + 1) / labels.length) * 100;

  return (
    <div className="mb-10">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[0.82rem] font-medium tracking-[0.04em] text-slate">
          {stepLabel}
        </p>
        <p className="hidden text-[0.82rem] text-slate sm:block">{labels[current]}</p>
      </div>
      <Progress value={value} aria-label={stepLabel} className="mt-3" />
      <ol className="mt-4 hidden gap-3 sm:flex">
        {labels.map((label, index) => (
          <li
            key={label}
            aria-current={index === current ? "step" : undefined}
            className={
              index === current
                ? "text-[0.78rem] font-semibold text-ink"
                : index < current
                  ? "text-[0.78rem] text-slate/70 line-through decoration-gold"
                  : "text-[0.78rem] text-slate/50"
            }
          >
            {label}
          </li>
        ))}
      </ol>
    </div>
  );
}

function SelectField({
  id,
  value,
  onChange,
  onBlur,
  label,
  placeholder,
  error,
  required,
  options,
  optionLabel,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  label: string;
  placeholder: string;
  error?: string;
  required?: boolean;
  options: readonly string[];
  optionLabel: (value: string) => string;
}) {
  return (
    <Field id={id} label={label} error={error} required={required}>
      <Select
        value={value}
        onValueChange={onChange}
        onOpenChange={(open) => !open && onBlur()}
      >
        <SelectTrigger
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        >
          {value ? optionLabel(value) : placeholder}
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {optionLabel(option)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}

/* ------------------------------------------------------------------ */
/* The wizard                                                          */
/* ------------------------------------------------------------------ */

export function PropertyInquiryWizard() {
  const t = useTranslations("sellPage");
  const tC = useTranslations("sellPage.fields");
  const tO = useTranslations("sellPage.options");
  const tR = useTranslations("sellPage.review");
  const reduceMotion = useReducedMotion();

  const [stepIndex, setStepIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const startedAtRef = useRef<number | undefined>(undefined);
  const submittedRef = useRef(false);
  const topRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    setValue,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<WizardValues>({ defaultValues });

  const step = stepKeys[stepIndex];

  const stepErrorEntries = useMemo(() => {
    const fields = stepFields[step];
    return fields
      .map((field) => [field, errors[field]] as const)
      .filter((entry): entry is [Path<WizardValues>, FieldError] =>
        Boolean(entry[1])
      );
  }, [errors, step]);

  function scrollToTop() {
    topRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  function validateStep(key: StepKey): boolean {
    const fields = stepFields[key];
    const result = stepSchemas[key].safeParse(getValues());

    clearErrors();

    if (result.success) return true;

    let valid = true;
    for (const issue of result.error.issues) {
      const field = String(issue.path[0] ?? "") as Path<WizardValues>;
      if (!fields.includes(field)) continue;
      valid = false;
      setError(field, { type: "manual", message: t(`wizard.errors.${field}`) });
    }
    return valid;
  }

  function revalidateOptionalOnBlur(field: Path<WizardValues>) {
    // Re-check the current step when an optional field (e.g. phone) is filled
    // so constraint errors surface early.
    if (!getValues(field)) return;
    validateStep(step);
  }

  function goNext() {
    if (!validateStep(step)) {
      scrollToTop();
      return;
    }
    setStepIndex(Math.min(stepIndex + 1, stepKeys.length - 1));
    scrollToTop();
  }

  function goBack() {
    setServerError(null);
    setStepIndex(Math.max(stepIndex - 1, 0));
    scrollToTop();
  }

  function goTo(index: number) {
    setServerError(null);
    setStepIndex(index);
    scrollToTop();
  }

  async function onSubmit(values: WizardValues) {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setServerError(null);

    const result = await submitPropertyInquiry({
      ...values,
      startedAt: startedAtRef.current,
    });

    if (result.ok) {
      setSubmitted(true);
      scrollToTop();
      return;
    }

    submittedRef.current = false;

    if (result.code === "invalid") {
      const fields = result.fields ?? [];
      for (const [index, key] of stepKeys.entries()) {
        if (fields.some((f) => (stepFields[key] as string[]).includes(f))) {
          setStepIndex(index);
          break;
        }
      }
      setServerError(t("wizard.errors.generic"));
    } else {
      setServerError(t(`wizard.errors.${serverCodeToKey[result.code]}`));
    }
    scrollToTop();
  }

  function resetWizard() {
    submittedRef.current = false;
    setSubmitted(false);
    setStepIndex(0);
    setServerError(null);
    reset(defaultValues);
  }

  /* --------------------------- Value helpers ------------------------ */

  const values = getValues();
  const optionLabel = (group: string, value: string) =>
    tO.has(`${group}.${value}`) ? tO(`${group}.${value}`) : value;

  const reviewSections: {
    key: "location" | "details" | "owner" | "additional";
    step: number;
    entries: { label: string; value: string }[];
  }[] = [
    {
      key: "location",
      step: 0,
      entries: [
        { label: tC("country"), value: values.country ? optionLabel("countries", values.country) : "" },
        { label: tC("postalCode"), value: values.postalCode },
        { label: tC("city"), value: values.city },
        { label: tC("street"), value: values.street },
      ],
    },
    {
      key: "details",
      step: 1,
      entries: [
        { label: tC("propertyType"), value: values.propertyType ? optionLabel("propertyTypes", values.propertyType) : "" },
        { label: tC("units"), value: values.units ? tR("unitsValue", { count: values.units }) : "" },
        { label: tC("area"), value: values.area ? tR("areaValue", { area: values.area }) : "" },
        { label: tC("occupancy"), value: values.occupancy ? optionLabel("occupancy", values.occupancy) : "" },
        { label: tC("constructionYear"), value: values.constructionYear ? tR("constructionYearValue", { year: values.constructionYear }) : "" },
        { label: tC("renovation"), value: values.renovation ? optionLabel("renovation", values.renovation) : "" },
        { label: tC("propertyCount"), value: values.propertyCount ? optionLabel("propertyCounts", values.propertyCount) : "" },
      ],
    },
    {
      key: "owner",
      step: 2,
      entries: [
        { label: tC("firstName"), value: values.firstName },
        { label: tC("lastName"), value: values.lastName },
        { label: tC("email"), value: values.email },
        { label: tC("phone"), value: values.phone },
        { label: tC("contactMethod"), value: values.contactMethod ? optionLabel("contactMethods", values.contactMethod) : "" },
      ],
    },
    {
      key: "additional",
      step: 3,
      entries: [
        { label: tC("reason"), value: values.reason ? optionLabel("reasons", values.reason) : "" },
        { label: tC("timeline"), value: values.timeline ? optionLabel("timelines", values.timeline) : "" },
        { label: tC("message"), value: values.message },
      ],
    },
  ];

  /* ------------------------------ Success --------------------------- */

  if (submitted) {
    return (
      <div
        ref={topRef}
        className="rounded-[1.75rem] border border-hairline bg-cream-soft p-8 text-center sm:p-12"
        role="status"
      >
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-ink text-cream">
          <Check className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-[1.9rem] leading-tight text-ink sm:text-[2.3rem]">
          {tR("successTitle")}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[0.98rem] leading-relaxed text-slate">
          {tR("successBody")}
        </p>
        <Button variant="secondary" className="mt-8" onClick={resetWizard}>
          {tR("successAgain")}
        </Button>
      </div>
    );
  }

  /* ------------------------------ Render ---------------------------- */

  return (
    <div ref={topRef} className="scroll-mt-28">
      <FormProgress
        current={stepIndex}
        labels={stepKeys.map((key) => t(`wizard.steps.${key}`))}
        stepLabel={t("wizard.stepLabel", {
          current: stepIndex + 1,
          total: stepKeys.length,
        })}
      />

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          initial={reduceMotion ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, x: -16 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void handleSubmit(onSubmit)(event);
            }}
            noValidate
            className="space-y-6"
          >
            {/* Honeypot — invisible to humans */}
            <div
              aria-hidden="true"
              className="absolute -left-[9999px] top-auto size-px overflow-hidden"
            >
              <label>
                {tC("honeypot")}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("company")}
                />
              </label>
            </div>

            {/* --------------------- Step 1 · Location --------------------- */}
            {step === "location" && (
              <fieldset className="space-y-6">
                <legend className="sr-only">{t("wizard.steps.location")}</legend>
                <div className="grid gap-6 sm:grid-cols-2">
                  <SelectField
                    id="w-country"
                    value={values.country}
                    onChange={(value) => {
                      setValue("country", value as WizardValues["country"]);
                      clearErrors("country");
                    }}
                    onBlur={() => {}}
                    label={tC("country")}
                    placeholder={tC("countryPlaceholder")}
                    error={errors.country?.message}
                    required
                    options={countryOpts}
                    optionLabel={(value) => optionLabel("countries", value)}
                  />
                  <Field id="w-postal" label={tC("postalCode")} error={errors.postalCode?.message} required>
                    <Input
                      id="w-postal"
                      autoComplete="postal-code"
                      {...fieldAria("w-postal", errors.postalCode?.message)}
                      {...register("postalCode")}
                    />
                  </Field>
                  <Field id="w-city" label={tC("city")} error={errors.city?.message} required>
                    <Input
                      id="w-city"
                      autoComplete="address-level2"
                      {...fieldAria("w-city", errors.city?.message)}
                      {...register("city")}
                    />
                  </Field>
                  <Field id="w-street" label={tC("street")}>
                    <Input
                      id="w-street"
                      autoComplete="street-address"
                      placeholder={tC("streetPlaceholder")}
                      {...register("street")}
                    />
                  </Field>
                </div>
              </fieldset>
            )}

            {/* --------------------- Step 2 · Details ---------------------- */}
            {step === "details" && (
              <fieldset className="space-y-6">
                <legend className="sr-only">{t("wizard.steps.details")}</legend>
                <div className="grid gap-6 sm:grid-cols-2">
                  <SelectField
                    id="w-type"
                    value={values.propertyType}
                    onChange={(value) => {
                      setValue("propertyType", value as WizardValues["propertyType"]);
                      clearErrors("propertyType");
                    }}
                    onBlur={() => {}}
                    label={tC("propertyType")}
                    placeholder={tC("propertyTypePlaceholder")}
                    error={errors.propertyType?.message}
                    required
                    options={propertyTypeOpts}
                    optionLabel={(value) => optionLabel("propertyTypes", value)}
                  />
                  <SelectField
                    id="w-occupancy"
                    value={values.occupancy}
                    onChange={(value) => {
                      setValue("occupancy", value as WizardValues["occupancy"]);
                      clearErrors("occupancy");
                    }}
                    onBlur={() => {}}
                    label={tC("occupancy")}
                    placeholder={tC("occupancyPlaceholder")}
                    error={errors.occupancy?.message}
                    required
                    options={occupancyOpts}
                    optionLabel={(value) => optionLabel("occupancy", value)}
                  />
                  <Field id="w-units" label={tC("units")} error={errors.units?.message} required>
                    <Input
                      id="w-units"
                      type="number"
                      min={1}
                      inputMode="numeric"
                      {...fieldAria("w-units", errors.units?.message)}
                      {...register("units")}
                    />
                  </Field>
                  <Field id="w-area" label={tC("area")} error={errors.area?.message} required>
                    <Input
                      id="w-area"
                      type="number"
                      min={10}
                      inputMode="numeric"
                      {...fieldAria("w-area", errors.area?.message)}
                      {...register("area")}
                    />
                  </Field>
                  <Field id="w-year" label={tC("constructionYear")} error={errors.constructionYear?.message}>
                    <Input
                      id="w-year"
                      type="number"
                      inputMode="numeric"
                      {...fieldAria("w-year", errors.constructionYear?.message)}
                      {...register("constructionYear")}
                    />
                  </Field>
                  <SelectField
                    id="w-renovation"
                    value={values.renovation}
                    onChange={(value) => {
                      setValue("renovation", value as WizardValues["renovation"]);
                      clearErrors("renovation");
                    }}
                    onBlur={() => {}}
                    label={tC("renovation")}
                    placeholder={tC("renovationPlaceholder")}
                    error={errors.renovation?.message}
                    options={renovationOpts}
                    optionLabel={(value) => optionLabel("renovation", value)}
                  />
                  <SelectField
                    id="w-count"
                    value={values.propertyCount}
                    onChange={(value) => {
                      setValue("propertyCount", value as WizardValues["propertyCount"]);
                      clearErrors("propertyCount");
                    }}
                    onBlur={() => {}}
                    label={tC("propertyCount")}
                    placeholder={tC("propertyCountPlaceholder")}
                    error={errors.propertyCount?.message}
                    options={propertyCountOpts}
                    optionLabel={(value) => optionLabel("propertyCounts", value)}
                  />
                </div>
              </fieldset>
            )}

            {/* ---------------------- Step 3 · Owner ----------------------- */}
            {step === "owner" && (
              <fieldset className="space-y-6">
                <legend className="sr-only">{t("wizard.steps.owner")}</legend>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field id="w-first" label={tC("firstName")} error={errors.firstName?.message} required>
                    <Input
                      id="w-first"
                      autoComplete="given-name"
                      {...fieldAria("w-first", errors.firstName?.message)}
                      {...register("firstName")}
                    />
                  </Field>
                  <Field id="w-last" label={tC("lastName")} error={errors.lastName?.message} required>
                    <Input
                      id="w-last"
                      autoComplete="family-name"
                      {...fieldAria("w-last", errors.lastName?.message)}
                      {...register("lastName")}
                    />
                  </Field>
                  <Field id="w-email" label={tC("email")} error={errors.email?.message} required>
                    <Input
                      id="w-email"
                      type="email"
                      autoComplete="email"
                      {...fieldAria("w-email", errors.email?.message)}
                      {...register("email")}
                    />
                  </Field>
                  <Field id="w-phone" label={tC("phone")} error={errors.phone?.message}>
                    <Input
                      id="w-phone"
                      type="tel"
                      autoComplete="tel"
                      {...fieldAria("w-phone", errors.phone?.message)}
                      {...register("phone", {
                        onBlur: () => revalidateOptionalOnBlur("phone"),
                      })}
                    />
                  </Field>
                </div>
                <fieldset>
                  <legend className="text-[0.84rem] font-medium text-ink">
                    {tC("contactMethod")}
                    <span aria-hidden="true" className="ml-1 text-gold">
                      *
                    </span>
                  </legend>
                  {errors.contactMethod?.message ? (
                    <p
                      id="w-contact-error"
                      role="alert"
                      className="mt-2 text-[0.85rem] text-clay"
                    >
                      {errors.contactMethod.message}
                    </p>
                  ) : null}
                  <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                    {contactMethodOpts.map((option) => (
                      <label
                        key={option}
                        className="flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-full border border-ink/20 bg-white/50 px-4 text-[0.9rem] text-ink transition-colors hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-cream"
                      >
                        <input
                          type="radio"
                          name="w-contact-method"
                          value={option}
                          checked={values.contactMethod === option}
                          onChange={() => {
                            setValue("contactMethod", option as WizardValues["contactMethod"]);
                            clearErrors("contactMethod");
                          }}
                          className="sr-only"
                        />
                        {optionLabel("contactMethods", option)}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </fieldset>
            )}

            {/* ------------------- Step 4 · Additional --------------------- */}
            {step === "additional" && (
              <fieldset className="space-y-6">
                <legend className="sr-only">{t("wizard.steps.additional")}</legend>
                <div className="grid gap-6 sm:grid-cols-2">
                  <SelectField
                    id="w-reason"
                    value={values.reason}
                    onChange={(value) => {
                      setValue("reason", value as WizardValues["reason"]);
                      clearErrors("reason");
                    }}
                    onBlur={() => {}}
                    label={tC("reason")}
                    placeholder={tC("reasonPlaceholder")}
                    error={errors.reason?.message}
                    options={reasonOpts}
                    optionLabel={(value) => optionLabel("reasons", value)}
                  />
                  <SelectField
                    id="w-timeline"
                    value={values.timeline}
                    onChange={(value) => {
                      setValue("timeline", value as WizardValues["timeline"]);
                      clearErrors("timeline");
                    }}
                    onBlur={() => {}}
                    label={tC("timeline")}
                    placeholder={tC("timelinePlaceholder")}
                    error={errors.timeline?.message}
                    options={timelineOpts}
                    optionLabel={(value) => optionLabel("timelines", value)}
                  />
                </div>
                <Field id="w-message" label={tC("message")}>
                  <Textarea
                    id="w-message"
                    rows={6}
                    placeholder={tC("messagePlaceholder")}
                    {...register("message")}
                  />
                </Field>
              </fieldset>
            )}

            {/* --------------------- Step 5 · Review ----------------------- */}
            {step === "review" && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-[1.6rem] leading-tight text-ink">{tR("title")}</h3>
                  <p className="mt-2 text-[0.94rem] text-slate">{tR("intro")}</p>
                </div>

                <div className="space-y-6">
                  {reviewSections.map((section) => (
                    <div
                      key={section.key}
                      className="overflow-hidden rounded-2xl border border-hairline bg-cream-soft"
                    >
                      <div className="flex items-center justify-between gap-4 border-b border-hairline px-6 py-4">
                        <h4 className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-slate">
                          {tR(`sections.${section.key}`)}
                        </h4>
                        <button
                          type="button"
                          onClick={() => goTo(section.step)}
                          className="inline-flex items-center gap-1.5 rounded-full text-[0.84rem] font-medium text-ink underline decoration-gold decoration-1 underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                        >
                          <PenLine className="size-3.5" aria-hidden="true" />
                          {t("wizard.edit")}
                        </button>
                      </div>
                      <dl className="grid gap-x-8 gap-y-3 px-6 py-5 sm:grid-cols-2">
                        {section.entries.map((entry) => (
                          <div key={entry.label}>
                            <dt className="text-[0.78rem] text-slate">{entry.label}</dt>
                            <dd className="mt-0.5 break-words text-[0.94rem] font-medium text-ink">
                              {entry.value || tR("notProvided")}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>

                <ConsentBlock
                  error={errors.consent?.message}
                  onChange={(checked) => {
                    setValue("consent", checked);
                    if (checked) clearErrors("consent");
                  }}
                  onBlur={() => {}}
                />
              </div>
            )}

            {/* Error summary for the current step */}
            {stepErrorEntries.length > 0 ? (
              <div
                role="alert"
                className="border border-clay/40 bg-clay/5 px-5 py-4"
              >
                <p className="text-[0.9rem] font-medium text-clay">
                  {t("wizard.errorSummaryTitle")}
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.85rem] text-clay">
                  {stepErrorEntries.map(([field, error]) => (
                    <li key={field}>{error?.message ?? t(`wizard.errors.${field}`)}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {serverError ? (
              <p
                role="alert"
                className="border border-clay/40 bg-clay/5 px-5 py-4 text-[0.9rem] text-clay"
              >
                {serverError}
              </p>
            ) : null}

            {/* Navigation */}
            <div className="flex flex-col-reverse gap-3 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
              {stepIndex > 0 ? (
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  onClick={goBack}
                  disabled={isSubmitting}
                >
                  <ArrowLeft aria-hidden="true" />
                  {t("wizard.back")}
                </Button>
              ) : (
                <span aria-hidden="true" />
              )}

              {step === "review" ? (
                <Button type="submit" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? (
                    t("wizard.submitting")
                  ) : (
                    <>
                      {t("wizard.submit")}
                      <ArrowRight aria-hidden="true" />
                    </>
                  )}
                </Button>
              ) : (
                <Button type="button" size="lg" onClick={goNext}>
                  {t("wizard.next")}
                  <ArrowRight aria-hidden="true" />
                </Button>
              )}
            </div>

            <p className="text-[0.84rem] leading-relaxed text-slate">
              {t.rich("hero.privacyNote", {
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
          </form>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Consent block (checkbox + privacy link)                             */
/* ------------------------------------------------------------------ */

function ConsentBlock({
  error,
  onChange,
  onBlur,
}: {
  error?: string;
  onChange: (checked: boolean) => void;
  onBlur: () => void;
}) {
  const tC = useTranslations("sellPage.fields");

  return (
    <div>
      <div className="flex items-start gap-3">
        <Checkbox
          id="w-consent"
          onCheckedChange={(checked) => onChange(checked === true)}
          onBlur={onBlur}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "w-consent-error" : undefined}
          className="mt-0.5"
        />
        <label htmlFor="w-consent" className="text-[0.9rem] leading-relaxed text-ink">
          {tC.rich("consent", {
            link: (chunks) => (
              <Link
                href="/privacy"
                className="underline decoration-gold decoration-1 underline-offset-4 transition-colors hover:decoration-forest"
              >
                {chunks}
              </Link>
            ),
          })}
        </label>
      </div>
      {error ? (
        <p id="w-consent-error" role="alert" className="mt-2 text-[0.85rem] text-clay">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const serverCodeToKey = {
  spam: "spam",
  rateLimited: "rateLimited",
  duplicate: "duplicate",
  notConfigured: "notConfigured",
  generic: "generic",
} as const;
