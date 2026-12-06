"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { propertyInquirySchema } from "@/schemas/inquiry";
import { isEmailConfigured, sendInquiryEmail } from "@/lib/email";
import { checkDuplicate, checkRateLimit, getClientKey } from "@/lib/rate-limit";

export type SubmitResult =
  | { ok: true }
  | {
      ok: false;
      code:
        | "invalid"
        | "spam"
        | "rateLimited"
        | "duplicate"
        | "notConfigured"
        | "generic";
      fields?: string[];
    };

const MIN_FILL_TIME_MS = 2500;

export async function submitPropertyInquiry(
  data: unknown
): Promise<SubmitResult> {
  try {
    const headerList = await headers();
    const ip =
      headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

    if (!checkRateLimit(getClientKey(ip, "inquiry"))) {
      return { ok: false, code: "rateLimited" };
    }

    const parsed = propertyInquirySchema.safeParse(data);
    if (!parsed.success) {
      return {
        ok: false,
        code: "invalid",
        fields: parsed.error.issues.map((issue) => String(issue.path[0] ?? "")),
      };
    }

    const inquiry = parsed.data;

    // Hidden honeypot field must remain empty.
    if (inquiry.company) {
      return { ok: false, code: "spam" };
    }

    // Time trap: the form must have been visible for a moment before submitting.
    if (!inquiry.startedAt || Date.now() - inquiry.startedAt < MIN_FILL_TIME_MS) {
      return { ok: false, code: "spam" };
    }

    const duplicateKey = createHash("sha256")
      .update(
        [
          inquiry.email.toLowerCase(),
          inquiry.postalCode,
          inquiry.city.toLowerCase(),
          inquiry.propertyType,
        ].join("|")
      )
      .digest("hex");

    if (!checkDuplicate(duplicateKey)) {
      return { ok: false, code: "duplicate" };
    }

    if (!isEmailConfigured()) {
      if (process.env.NODE_ENV === "production") {
        console.error(
          "Inquiry email is not configured. Set RESEND_API_KEY and INQUIRY_EMAIL_TO — see .env.example. The submission was rejected to avoid silently discarding it."
        );
        return { ok: false, code: "notConfigured" };
      }

      // Development fallback: log the inquiry so it is not silently discarded.
      console.log(
        "[INQUIRY · development fallback — configure RESEND_API_KEY to deliver by email]\n" +
          JSON.stringify(inquiry, null, 2)
      );
      return { ok: true };
    }

    await sendInquiryEmail({
      subject: `New property inquiry — ${inquiry.postalCode} ${inquiry.city}`,
      replyTo: inquiry.email,
      lines: [
        "NEW PROPERTY INQUIRY",
        `Name: ${inquiry.firstName} ${inquiry.lastName}`,
        `Email: ${inquiry.email}`,
        `Phone: ${inquiry.phone ?? "—"}`,
        `Preferred contact: ${inquiry.contactMethod}`,
        "",
        "PROPERTY",
        `Country: ${inquiry.country}`,
        `Location: ${inquiry.postalCode} ${inquiry.city}${inquiry.street ? `, ${inquiry.street}` : ""}`,
        `Property type: ${inquiry.propertyType}`,
        `Residential units: ${inquiry.units}`,
        `Building area: ${inquiry.area} m²`,
        `Occupancy: ${inquiry.occupancy}`,
        `Construction year: ${inquiry.constructionYear ?? "—"}`,
        `Renovation status: ${inquiry.renovation ?? "—"}`,
        `Number of properties: ${inquiry.propertyCount ?? "—"}`,
        "",
        "ADDITIONAL INFORMATION",
        `Reason: ${inquiry.reason ?? "—"}`,
        `Timeline: ${inquiry.timeline ?? "—"}`,
        `Message: ${inquiry.message ?? "—"}`,
        "",
        `Consent to process inquiry data: yes`,
        `Language of the form: ${headerList.get("x-inquiry-locale") ?? "unknown"}`,
      ],
    });

    return { ok: true };
  } catch (error) {
    console.error("submitPropertyInquiry failed:", error);
    return { ok: false, code: "generic" };
  }
}
