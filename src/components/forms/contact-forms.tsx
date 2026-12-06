"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, useController, type UseFormRegister } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { Field, fieldAria } from "@/components/forms/form-field";
import {
  propertyShortInquirySchema,
  generalInquirySchema,
  propertyTypeValues,
} from "@/schemas/inquiry";
import {
  submitGeneralInquiry,
  submitPropertyShortInquiry,
} from "@/actions/contact";

/** Hidden honeypot input — invisible to humans, tempting for bots. */
function Honeypot({
  registration,
  label,
}: {
  registration: ReturnType<UseFormRegister<Record<string, unknown>>>;
  label: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="absolute -left-[9999px] top-auto size-px overflow-hidden"
    >
      <label>
        {label}
        <input type="text" tabIndex={-1} autoComplete="off" {...registration} />
      </label>
    </div>
  );
}

function useStartedAt() {
  const ref = useRef<number | undefined>(undefined);
  useEffect(() => {
    ref.current = Date.now();
  }, []);
  return ref;
}

type ServerCode = "rateLimited" | "notConfigured" | "spam" | "generic";

export function PropertyShortInquiryForm() {
  const t = useTranslations("contactPage.propertyForm");
  const tOpt = useTranslations("sellPage.options.propertyTypes");
  const tf = useTranslations("forms.errors");
  const th = useTranslations("sellPage.fields");
  const startedAt = useStartedAt();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<z.input<typeof propertyShortInquirySchema>>({
    resolver: zodResolver(propertyShortInquirySchema),
    defaultValues: {
      company: "",
      name: "",
      email: "",
      postalCode: "",
      city: "",
      message: "",
    },
  });

  const {
    field: { value: typeValue, onChange: onTypeChange, onBlur: onTypeBlur },
  } = useController({ control, name: "propertyType" });

  async function onSubmit(values: z.input<typeof propertyShortInquirySchema>) {
    setServerError(null);
    const result = await submitPropertyShortInquiry({
      ...values,
      startedAt: startedAt.current,
    });

    if (result.ok) {
      toast.success(t("success"));
      reset();
      return;
    }

    if (result.code !== "invalid" && result.code !== "duplicate") {
      const code = result.code as ServerCode;
      const message =
        code === "generic" ? tf("generic") : tf(code === "spam" ? "generic" : code);
      setServerError(message);
    }
    toast.error(t("error"));
  }

  return (
    <form
      onSubmit={(event) => void handleSubmit(onSubmit)(event)}
      noValidate
      className="space-y-5"
    >
      <Honeypot registration={register("company")} label={th("honeypot")} />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="cp-name"
          label={t("name")}
          error={errors.name ? tf("name") : undefined}
          required
        >
          <Input
            id="cp-name"
            autoComplete="name"
            {...fieldAria("cp-name", errors.name && "x")}
            {...register("name")}
          />
        </Field>
        <Field
          id="cp-email"
          label={t("email")}
          error={errors.email ? tf("email") : undefined}
          required
        >
          <Input
            id="cp-email"
            type="email"
            autoComplete="email"
            {...fieldAria("cp-email", errors.email && "x")}
            {...register("email")}
          />
        </Field>
        <Field
          id="cp-postal"
          label={t("postalCode")}
          error={errors.postalCode ? tf("postalCode") : undefined}
          required
        >
          <Input
            id="cp-postal"
            autoComplete="postal-code"
            {...fieldAria("cp-postal", errors.postalCode && "x")}
            {...register("postalCode")}
          />
        </Field>
        <Field
          id="cp-city"
          label={t("city")}
          error={errors.city ? tf("city") : undefined}
          required
        >
          <Input
            id="cp-city"
            autoComplete="address-level2"
            {...fieldAria("cp-city", errors.city && "x")}
            {...register("city")}
          />
        </Field>
      </div>

      <Field
        id="cp-type"
        label={t("propertyType")}
        error={errors.propertyType ? tf("propertyType") : undefined}
        required
      >
        <Select value={typeValue ?? ""} onValueChange={onTypeChange} onOpenChange={(open) => !open && onTypeBlur()}>
          <SelectTrigger
            id="cp-type"
            aria-invalid={errors.propertyType ? true : undefined}
          >
            {typeValue ? tOpt(typeValue) : t("propertyTypePlaceholder")}
          </SelectTrigger>
          <SelectContent>
            {propertyTypeValues.map((value) => (
              <SelectItem key={value} value={value}>
                {tOpt(value)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field
        id="cp-message"
        label={t("message")}
        error={errors.message ? tf("message") : undefined}
        required
      >
        <Textarea
          id="cp-message"
          rows={5}
          placeholder={t("messagePlaceholder")}
          {...fieldAria("cp-message", errors.message && "x")}
          {...register("message")}
        />
      </Field>

      {serverError ? (
        <p
          role="alert"
          className="rounded-xl border border-clay/40 bg-clay/5 px-4 py-3 text-[0.9rem] text-clay"
        >
          {serverError}
        </p>
      ) : null}

      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "…" : t("submit")}
      </Button>
    </form>
  );
}

export function GeneralInquiryForm() {
  const t = useTranslations("contactPage.generalForm");
  const tf = useTranslations("forms.errors");
  const th = useTranslations("sellPage.fields");
  const startedAt = useStartedAt();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<z.input<typeof generalInquirySchema>>({
    resolver: zodResolver(generalInquirySchema),
    defaultValues: { company: "", name: "", email: "", message: "" },
  });

  async function onSubmit(values: z.input<typeof generalInquirySchema>) {
    setServerError(null);
    const result = await submitGeneralInquiry({
      ...values,
      startedAt: startedAt.current,
    });

    if (result.ok) {
      toast.success(t("success"));
      reset();
      return;
    }

    if (result.code !== "invalid" && result.code !== "duplicate") {
      const code = result.code as ServerCode;
      setServerError(code === "generic" ? tf("generic") : tf(code === "spam" ? "generic" : code));
    }
    toast.error(t("error"));
  }

  return (
    <form
      onSubmit={(event) => void handleSubmit(onSubmit)(event)}
      noValidate
      className="space-y-5"
    >
      <Honeypot registration={register("company")} label={th("honeypot")} />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="cg-name"
          label={t("name")}
          error={errors.name ? tf("name") : undefined}
          required
        >
          <Input
            id="cg-name"
            autoComplete="name"
            {...fieldAria("cg-name", errors.name && "x")}
            {...register("name")}
          />
        </Field>
        <Field
          id="cg-email"
          label={t("email")}
          error={errors.email ? tf("email") : undefined}
          required
        >
          <Input
            id="cg-email"
            type="email"
            autoComplete="email"
            {...fieldAria("cg-email", errors.email && "x")}
            {...register("email")}
          />
        </Field>
      </div>

      <Field
        id="cg-message"
        label={t("message")}
        error={errors.message ? tf("message") : undefined}
        required
      >
        <Textarea
          id="cg-message"
          rows={5}
          placeholder={t("messagePlaceholder")}
          {...fieldAria("cg-message", errors.message && "x")}
          {...register("message")}
        />
      </Field>

      {serverError ? (
        <p
          role="alert"
          className="rounded-xl border border-clay/40 bg-clay/5 px-4 py-3 text-[0.9rem] text-clay"
        >
          {serverError}
        </p>
      ) : null}

      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "…" : t("submit")}
      </Button>
    </form>
  );
}
