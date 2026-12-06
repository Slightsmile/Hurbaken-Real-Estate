"use server";

import { headers } from "next/headers";
import {
  generalInquirySchema,
  propertyShortInquirySchema,
} from "@/schemas/inquiry";
import { isEmailConfigured, sendInquiryEmail } from "@/lib/email";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";
import type { SubmitResult } from "./inquiry";

const MIN_FILL_TIME_MS = 2500;

export async function submitPropertyShortInquiry(
  data: unknown
): Promise<SubmitResult> {
  try {
    const headerList = await headers();
    const ip =
      headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

    if (!checkRateLimit(getClientKey(ip, "contact-property"))) {
      return { ok: false, code: "rateLimited" };
    }

    const parsed = propertyShortInquirySchema.safeParse(data);
    if (!parsed.success) {
      return {
        ok: false,
        code: "invalid",
        fields: parsed.error.issues.map((issue) => String(issue.path[0] ?? "")),
      };
    }

    const inquiry = parsed.data;

    if (inquiry.company) return { ok: false, code: "spam" };
    if (
      !inquiry.startedAt ||
      Date.now() - inquiry.startedAt < MIN_FILL_TIME_MS
    ) {
      return { ok: false, code: "spam" };
    }

    if (!isEmailConfigured()) {
      if (process.env.NODE_ENV === "production") {
        console.error(
          "Inquiry email is not configured. Set RESEND_API_KEY and INQUIRY_EMAIL_TO — see .env.example."
        );
        return { ok: false, code: "notConfigured" };
      }
      console.log(
        "[CONTACT · property inquiry · development fallback]\n" +
          JSON.stringify(inquiry, null, 2)
      );
      return { ok: true };
    }

    await sendInquiryEmail({
      subject: `Property inquiry (contact page) — ${inquiry.city}`,
      replyTo: inquiry.email,
      lines: [
        "PROPERTY INQUIRY VIA CONTACT PAGE",
        `Name: ${inquiry.name}`,
        `Email: ${inquiry.email}`,
        `Location: ${inquiry.postalCode} ${inquiry.city}`,
        `Property type: ${inquiry.propertyType}`,
        "",
        "Message:",
        inquiry.message,
      ],
    });

    return { ok: true };
  } catch (error) {
    console.error("submitPropertyShortInquiry failed:", error);
    return { ok: false, code: "generic" };
  }
}

export async function submitGeneralInquiry(
  data: unknown
): Promise<SubmitResult> {
  try {
    const headerList = await headers();
    const ip =
      headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

    if (!checkRateLimit(getClientKey(ip, "contact-general"))) {
      return { ok: false, code: "rateLimited" };
    }

    const parsed = generalInquirySchema.safeParse(data);
    if (!parsed.success) {
      return {
        ok: false,
        code: "invalid",
        fields: parsed.error.issues.map((issue) => String(issue.path[0] ?? "")),
      };
    }

    const inquiry = parsed.data;

    if (inquiry.company) return { ok: false, code: "spam" };
    if (
      !inquiry.startedAt ||
      Date.now() - inquiry.startedAt < MIN_FILL_TIME_MS
    ) {
      return { ok: false, code: "spam" };
    }

    if (!isEmailConfigured()) {
      if (process.env.NODE_ENV === "production") {
        console.error(
          "Inquiry email is not configured. Set RESEND_API_KEY and INQUIRY_EMAIL_TO — see .env.example."
        );
        return { ok: false, code: "notConfigured" };
      }
      console.log(
        "[CONTACT · general inquiry · development fallback]\n" +
          JSON.stringify(inquiry, null, 2)
      );
      return { ok: true };
    }

    await sendInquiryEmail({
      subject: "General message via the website",
      replyTo: inquiry.email,
      lines: [
        "GENERAL MESSAGE VIA CONTACT PAGE",
        `Name: ${inquiry.name}`,
        `Email: ${inquiry.email}`,
        "",
        "Message:",
        inquiry.message,
      ],
    });

    return { ok: true };
  } catch (error) {
    console.error("submitGeneralInquiry failed:", error);
    return { ok: false, code: "generic" };
  }
}
