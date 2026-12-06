import { Resend } from "resend";

export type InquiryEmail = {
  subject: string;
  replyTo?: string;
  lines: string[];
};

export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.INQUIRY_EMAIL_TO);
}

function formatLines(lines: string[]): string {
  return lines.join("\n\n");
}

export async function sendInquiryEmail(email: InquiryEmail): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_EMAIL_TO;
  const from =
    process.env.INQUIRY_EMAIL_FROM ??
    "Huurbaken Website <onboarding@resend.dev>";

  if (!apiKey || !to) {
    throw new Error(
      "Email is not configured. Set RESEND_API_KEY and INQUIRY_EMAIL_TO (see .env.example)."
    );
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from,
    to: to.split(",").map((address) => address.trim()),
    subject: email.subject,
    text: formatLines(email.lines),
    ...(email.replyTo ? { replyTo: email.replyTo } : {}),
  });

  if (error) {
    throw new Error(`Resend failed to deliver the inquiry email: ${error.message}`);
  }
}
