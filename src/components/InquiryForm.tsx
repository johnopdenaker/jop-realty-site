"use client";

import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { submitInquiry } from "@/app/inquiry/actions";
import { sendGaEvent } from "@/lib/ga";
import type { InquiryState } from "@/lib/inquiry";
import { EMAIL_INFO, INTERESTS, TIMING_OPTIONS, type Interest } from "@/lib/site";

const initialState: InquiryState = {
  status: "idle",
  message: "",
  track: false,
  mailtoHref: "",
  nonce: "",
};

export function InquiryForm({
  defaultInterest = "Warehouse or industrial",
  idPrefix = "inquiry",
}: {
  defaultInterest?: Interest;
  idPrefix?: string;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const tracked = useRef("");
  const [state, formAction, pending] = useActionState(submitInquiry, initialState);

  useEffect(() => {
    if (state.status !== "sent" && state.status !== "mailto") return;

    if (state.track && state.nonce && tracked.current !== state.nonce) {
      let alreadyTracked = false;
      const key = `jop-lead-${state.nonce}`;
      try {
        alreadyTracked = sessionStorage.getItem(key) === "1";
        if (!alreadyTracked) sessionStorage.setItem(key, "1");
      } catch {
        alreadyTracked = false;
      }
      if (!alreadyTracked) {
        tracked.current = state.nonce;
        sendGaEvent("generate_lead", {
          form_id: idPrefix,
          method: state.status === "sent" ? "server" : "mailto",
          transport_type: "beacon",
        });
        if (state.status === "mailto" && state.mailtoHref.startsWith(`mailto:${EMAIL_INFO}?`)) {
          window.location.href = state.mailtoHref;
        }
      }
    }

    formRef.current?.reset();
  }, [state, idPrefix]);

  const mailtoReady =
    state.status === "mailto" && state.mailtoHref.startsWith(`mailto:${EMAIL_INFO}?`);

  return (
    <form ref={formRef} action={formAction} className="relative border border-line bg-white p-6 sm:p-8">
      <p className="text-sm leading-6 text-muted">
        Required fields are marked. Your inquiry goes to {EMAIL_INFO}. Nothing is stored on this
        website.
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
            {TIMING_OPTIONS.map((timing) => (
              <option key={timing}>{timing}</option>
            ))}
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
        <input type="hidden" name="form_id" value={idPrefix} />
        <button
          type="submit"
          disabled={pending}
          aria-busy={pending}
          className="inline-flex min-h-12 items-center justify-center bg-blue px-5 text-sm font-semibold text-white hover:bg-navy disabled:opacity-70"
        >
          Email this inquiry
        </button>
        {state.status === "sent" ? (
          <p role="status" className="text-sm leading-6 text-ink">
            {state.message}
          </p>
        ) : null}
        {state.status === "mailto" ? (
          <p role="status" className="text-sm leading-6 text-ink">
            {state.message.endsWith("use the email link beside the form.") && mailtoReady ? (
              <>
                {state.message.replace(/use the email link beside the form\.$/, "")}
                <a
                  href={state.mailtoHref}
                  className="font-semibold text-blue underline decoration-line underline-offset-4"
                >
                  open the email
                </a>{" "}
                or use the email link beside the form.
              </>
            ) : (
              state.message
            )}
          </p>
        ) : null}
        {state.status === "invalid" ? (
          <p role="alert" className="text-sm leading-6 text-ink">
            {state.message}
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
