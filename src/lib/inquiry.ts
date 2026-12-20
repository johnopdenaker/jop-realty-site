import {
  EMAIL_INFO,
  INTERESTS,
  PHOTOS_PATH,
  SITE_URL,
  TIMING_OPTIONS,
  YARD_PATH,
  type Interest,
} from "@/lib/site";

/**
 * Leasing inquiries go to info@joprealty.com through Resend when
 * RESEND_API_KEY is set. Optional RESEND_FROM overrides the From address;
 * that domain has to be verified in Resend. With no key, the form falls
 * back to a mailto link instead of failing quietly.
 */

export const INQUIRY_SUBJECT = "Leasing inquiry — 409 Wilson Street, Chester, PA";

const MAX_MESSAGE = 4000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 8;

export type InquiryField =
  | "name"
  | "email"
  | "phone"
  | "interest"
  | "timing"
  | "message";

export type InquiryFieldErrors = Partial<Record<InquiryField, string>>;

export type InquiryState = {
  status: "idle" | "sent" | "mailto" | "invalid";
  message: string;
  track: boolean;
  mailtoHref: string;
  nonce: string;
  fieldErrors: InquiryFieldErrors;
};

export type ValidInquiry = {
  name: string;
  email: string;
  phone: string;
  interest: Interest;
  timing: string;
  message: string;
  formId: string;
};

type MailEnv = {
  apiKey?: string;
  from?: string;
};

const recentInquiries = new Map<string, number[]>();

export function inquiryMessage(kind: "sent" | "mailto" | "failed"): string {
  if (kind === "sent") {
    return `Your inquiry was sent to ${EMAIL_INFO}. We reply directly.`;
  }
  const opener =
    kind === "failed" ? "We could not send that from the website. Your email app should open" : "Your email app should open";
  return `${opener} with this inquiry addressed to ${EMAIL_INFO}. If it does not, use the email link beside the form.`;
}

export function validateInquiry(input: {
  name: string;
  email: string;
  phone: string;
  interest: string;
  timing: string;
  message: string;
  formId: string;
}):
  | { ok: true; inquiry: ValidInquiry }
  | { ok: false; message: string; fieldErrors: InquiryFieldErrors } {
  const name = singleLine(input.name, 120);
  const email = singleLine(input.email, 254).toLowerCase();
  const phone = singleLine(input.phone, 40);
  const interest = singleLine(input.interest, 80);
  const timing = singleLine(input.timing, 80);
  const message = input.message.replace(/\0/g, "").replace(/\r\n/g, "\n").trim();
  const formId = /^[a-z0-9-]{1,40}$/.test(input.formId) ? input.formId : "inquiry";
  const fieldErrors: InquiryFieldErrors = {};

  if (!name) fieldErrors.name = "Enter your name.";
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
    fieldErrors.email = "Enter a valid email address.";
  }
  if (phone && !/^[0-9+().\-\s]{7,40}$/.test(phone)) {
    fieldErrors.phone = "Enter a phone number, or leave that field blank.";
  }
  if (!isInterest(interest)) fieldErrors.interest = "Choose a space of interest.";
  if (timing && !TIMING_OPTIONS.includes(timing as (typeof TIMING_OPTIONS)[number])) {
    fieldErrors.timing = "Choose a timing option, or leave it blank.";
  }
  if (!message) fieldErrors.message = "Tell us what you need.";
  else if (message.length > MAX_MESSAGE) {
    fieldErrors.message = "Shorten the message and try again.";
  }

  const firstError = (
    ["name", "email", "phone", "interest", "timing", "message"] as const
  ).find((field) => fieldErrors[field]);
  if (firstError || !isInterest(interest)) {
    return {
      ok: false,
      message: firstError ? (fieldErrors[firstError] ?? "") : "Choose a space of interest.",
      fieldErrors,
    };
  }

  return {
    ok: true,
    inquiry: { name, email, phone, interest, timing, message, formId },
  };
}

export function inquiryLimited(email: string, now = Date.now()): boolean {
  const key = email.toLowerCase();
  const hits = (recentInquiries.get(key) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  if (hits.length >= RATE_LIMIT) {
    recentInquiries.set(key, hits);
    return true;
  }
  hits.push(now);
  recentInquiries.set(key, hits);
  return false;
}

export function inquiryBody(inquiry: ValidInquiry, message = inquiry.message): string {
  return [
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Phone: ${inquiry.phone || "Not provided"}`,
    `Interest: ${inquiry.interest}`,
    `Timing: ${inquiry.timing || "Not provided"}`,
    `Page: ${pageForForm(inquiry.formId)}`,
    "",
    message,
  ].join("\n");
}

export function inquiryMailto(inquiry: ValidInquiry): string {
  let message = inquiry.message;
  let body = inquiryBody(inquiry, message);
  let href = mailtoHref(body);
  while (href.length > 1800 && message.length > 240) {
    message = message.slice(0, Math.floor(message.length * 0.7)).trimEnd();
    body = inquiryBody(
      inquiry,
      `${message}\n\n(Message shortened. Email the rest to ${EMAIL_INFO}.)`,
    );
    href = mailtoHref(body);
  }
  return href;
}

export async function deliverInquiry(
  inquiry: ValidInquiry,
  fetchImpl: typeof fetch = fetch,
  env: MailEnv = {
    apiKey: process.env.RESEND_API_KEY,
    from: process.env.RESEND_FROM,
  },
): Promise<"sent" | "unconfigured" | "failed"> {
  const apiKey = env.apiKey?.trim();
  if (!apiKey) return "unconfigured";

  const from = env.from?.trim() || `JOP Realty <${EMAIL_INFO}>`;

  try {
    const response = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [EMAIL_INFO],
        reply_to: inquiry.email,
        subject: INQUIRY_SUBJECT,
        text: inquiryBody(inquiry),
      }),
      signal: AbortSignal.timeout(12_000),
    });
    if (!response.ok) {
      console.error("Inquiry email was not accepted", response.status, await resendDetail(response));
      return "failed";
    }
    return "sent";
  } catch {
    console.error("Inquiry email request failed");
    return "failed";
  }
}

function mailtoHref(body: string): string {
  return `mailto:${EMAIL_INFO}?subject=${encodeURIComponent(INQUIRY_SUBJECT)}&body=${encodeURIComponent(body)}`;
}

function pageForForm(formId: string): string {
  if (formId === "home-inquiry") return `${SITE_URL}/`;
  if (formId === "yard-inquiry") return `${SITE_URL}${YARD_PATH}`;
  if (formId === "photos-inquiry") return `${SITE_URL}${PHOTOS_PATH}`;
  return formId;
}

function singleLine(value: string, max: number): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

function isInterest(value: string): value is Interest {
  return (INTERESTS as readonly string[]).includes(value);
}

async function resendDetail(response: Response): Promise<string> {
  try {
    const payload = (await response.json()) as { message?: unknown };
    return typeof payload.message === "string" ? payload.message.slice(0, 200) : "";
  } catch {
    return "";
  }
}
