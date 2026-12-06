import { z } from "zod";

export const countryValues = ["de", "nl", "be", "at", "other"] as const;
export const propertyTypeValues = [
  "apartmentBuilding",
  "multiFamilyHouse",
  "rentedHouse",
  "rentedApartment",
  "portfolio",
  "mixedUse",
] as const;
export const occupancyValues = ["fullyRented", "partiallyRented", "vacant"] as const;
export const renovationValues = [
  "renovated",
  "partiallyRenovated",
  "needsRenovation",
  "original",
  "unsure",
] as const;
export const propertyCountValues = [
  "one",
  "twoToFour",
  "fiveToTen",
  "moreThanTen",
] as const;
export const contactMethodValues = ["email", "phone"] as const;
export const reasonValues = [
  "inherited",
  "retirement",
  "simplifying",
  "relocation",
  "financial",
  "other",
] as const;
export const timelineValues = ["asap", "sixMonths", "oneYear", "flexible"] as const;

const optionalEnum = <T extends readonly [string, ...string[]]>(values: T) =>
  z.preprocess(
    (v) => (v === "" || v === null || v === undefined ? undefined : v),
    z.enum(values).optional()
  );

const optionalYear = z.preprocess(
  (v) => (v === "" || v === null || v === undefined ? undefined : v),
  z.coerce
    .number()
    .int()
    .min(1700)
    .max(new Date().getFullYear() + 5)
    .optional()
);

export const propertyInquirySchema = z.object({
  /** Anti-spam: hidden field, must stay empty. */
  company: z.string().max(0).optional(),
  /** Anti-spam: client timestamp of when the form was opened. */
  startedAt: z.number().int().nonnegative().optional(),

  // Step 1 — Property location
  country: z.enum(countryValues),
  postalCode: z
    .string()
    .trim()
    .min(2)
    .max(12)
    .regex(/^[A-Za-z0-9][A-Za-z0-9\s-]*$/),
  city: z.string().trim().min(1).max(120),
  street: z
    .string()
    .trim()
    .max(200)
    .optional()
    .or(z.literal("").transform(() => undefined)),

  // Step 2 — Property details
  propertyType: z.enum(propertyTypeValues),
  units: z.coerce.number().int().min(1).max(2000),
  area: z.coerce.number().int().min(10).max(2_000_000),
  occupancy: z.enum(occupancyValues),
  constructionYear: optionalYear,
  renovation: optionalEnum(renovationValues),
  propertyCount: optionalEnum(propertyCountValues),

  // Step 3 — Owner information
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.email().max(200),
  phone: z.preprocess(
    (v) => (v === "" || v === null || v === undefined ? undefined : v),
    z
      .string()
      .trim()
      .regex(/^[+()\d][\d\s()+-]{5,39}$/)
      .optional()
  ),
  contactMethod: z.enum(contactMethodValues),

  // Step 4 — Additional information
  reason: optionalEnum(reasonValues),
  timeline: optionalEnum(timelineValues),
  message: z.preprocess(
    (v) => (v === "" || v === null || v === undefined ? undefined : v),
    z.string().trim().max(5000).optional()
  ),

  // Step 5 — Consent
  consent: z.boolean().refine((v) => v === true),
});

export type PropertyInquiry = z.infer<typeof propertyInquirySchema>;

export const propertyShortInquirySchema = z.object({
  company: z.string().max(0).optional(),
  startedAt: z.number().int().nonnegative().optional(),
  name: z.string().trim().min(1).max(120),
  email: z.email().max(200),
  postalCode: z
    .string()
    .trim()
    .min(2)
    .max(12)
    .regex(/^[A-Za-z0-9][A-Za-z0-9\s-]*$/),
  city: z.string().trim().min(1).max(120),
  propertyType: z.enum(propertyTypeValues),
  message: z.string().trim().min(1).max(5000),
});

export type PropertyShortInquiry = z.infer<typeof propertyShortInquirySchema>;

export const generalInquirySchema = z.object({
  company: z.string().max(0).optional(),
  startedAt: z.number().int().nonnegative().optional(),
  name: z.string().trim().min(1).max(120),
  email: z.email().max(200),
  message: z.string().trim().min(1).max(5000),
});

export type GeneralInquiry = z.infer<typeof generalInquirySchema>;
