"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { sendGaEvent } from "@/lib/ga";
import { EMAIL_INFO, INTERESTS, type Interest } from "@/lib/site";

export function InquiryForm({
  defaultInterest = "Warehouse or industrial",
  idPrefix = "inquiry",
}: {
  defaultInterest?: Interest;
  idPrefix?: string;
}) {
  const [status, setStatus] = useState<"idle" | "ready">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const trap = String(data.get("company_website") ?? "").trim();
    if (trap) return;

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const interest = String(data.get("interest") ?? "").trim();
    const timing = String(data.get("timing") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = "Leasing inquiry — 409 Wilson Street, Chester, PA";
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      `Interest: ${interest}`,
      `Timing: ${timing || "Not provided"}`,
      "",
      message,
    ].join("\n");

    const href = `mailto:${EMAIL_INFO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    sendGaEvent("generate_lead", { form_id: idPrefix });
    setStatus("ready");
    window.location.href = href;
  }

  return (
    <form
      onSubmit={onSubmit}
      action={`mailto:${EMAIL_INFO}`}
      method="post"
      encType="text/plain"
      className="relative border border-line bg-white p-6 sm:p-8"
    >
      <p className="text-sm leading-6 text-muted">
        Required fields are marked. This opens an email to {EMAIL_INFO} on your device.
        Nothing is stored on this website.
      </p>
      <div className="mt-6 grid gap-5">
        <Field id={`${idPrefix}-name`} label="Name" required>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            className={inputClass}
          />
        </Field>
        <Field id={`${idPrefix}-email`} label="Email" required>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            className={inputClass}
          />
        </Field>
        <Field id={`${idPrefix}-phone`} label="Phone">
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            className={inputClass}
          />
        </Field>
        <Field id={`${idPrefix}-interest`} label="Space of interest" required>
          <select
            id={`${idPrefix}-interest`}
            name="interest"
            required
            defaultValue={defaultInterest}
            className={inputClass}
          >
            {INTERESTS.map((interest) => (
              <option key={interest} value={interest}>
                {interest}
              </option>
            ))}
          </select>
        </Field>
        <Field id={`${idPrefix}-timing`} label="Timing">
          <select id={`${idPrefix}-timing`} name="timing" defaultValue="" className={inputClass}>
            <option value="">Select if you know</option>
            <option>As soon as space is available</option>
            <option>Within the next few months</option>
            <option>Planning further ahead</option>
          </select>
        </Field>
        <Field id={`${idPrefix}-message`} label="What you need" required>
          <textarea
            id={`${idPrefix}-message`}
            name="message"
            required
            rows={5}
            className={`${inputClass} resize-y`}
            placeholder="Use, rough amount of space, and whether you need the building, the yard, or both."
          />
        </Field>
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center bg-blue px-5 text-sm font-semibold text-white hover:bg-navy"
        >
          Email this inquiry
        </button>
        {status === "ready" ? (
          <p role="status" className="text-sm leading-6 text-ink">
            Your email app should open with this inquiry addressed to {EMAIL_INFO}. If it does
            not, use the email link beside the form.
          </p>
        ) : null}
      </div>
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Company website</label>
        <input
          id={`${idPrefix}-website`}
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
    </form>
  );
}

const inputClass =
  "mt-2 w-full min-h-12 border border-line bg-white px-3 text-base text-ink";

function Field({
  id,
  label,
  required = false,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
        {required ? (
          <>
            <span aria-hidden="true" className="text-blue">
              {" "}
              *
            </span>
            <span className="sr-only"> required</span>
          </>
        ) : null}
      </label>
      {children}
    </div>
  );
}
