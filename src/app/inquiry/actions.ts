"use server";

import {
  deliverInquiry,
  inquiryLimited,
  inquiryMailto,
  inquiryMessage,
  validateInquiry,
  type InquiryState,
} from "@/lib/inquiry";
import { EMAIL_INFO } from "@/lib/site";

function field(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function submitInquiry(
  _previous: InquiryState,
  formData: FormData,
): Promise<InquiryState> {
  const honeypot = field(formData, "company_website").trim();
  if (honeypot) {
    return {
      status: "sent",
      message: inquiryMessage("sent"),
      track: false,
      mailtoHref: "",
      nonce: crypto.randomUUID(),
      fieldErrors: {},
    };
  }

  const parsed = validateInquiry({
    name: field(formData, "name"),
    email: field(formData, "email"),
    phone: field(formData, "phone"),
    interest: field(formData, "interest"),
    timing: field(formData, "timing"),
    message: field(formData, "message"),
    formId: field(formData, "form_id"),
  });

  if (!parsed.ok) {
    return {
      status: "invalid",
      message: parsed.message,
      track: false,
      mailtoHref: "",
      nonce: "",
      fieldErrors: parsed.fieldErrors,
    };
  }

  if (inquiryLimited(parsed.inquiry.email)) {
    return {
      status: "invalid",
      message: `Please wait a few minutes, or email ${EMAIL_INFO} directly.`,
      track: false,
      mailtoHref: "",
      nonce: "",
      fieldErrors: {},
    };
  }

  const delivery = await deliverInquiry(parsed.inquiry);
  if (delivery === "sent") {
    return {
      status: "sent",
      message: inquiryMessage("sent"),
      track: true,
      mailtoHref: "",
      nonce: crypto.randomUUID(),
      fieldErrors: {},
    };
  }

  return {
    status: "mailto",
    message: inquiryMessage(delivery === "failed" ? "failed" : "mailto"),
    track: true,
    mailtoHref: inquiryMailto(parsed.inquiry),
    nonce: crypto.randomUUID(),
    fieldErrors: {},
  };
}
