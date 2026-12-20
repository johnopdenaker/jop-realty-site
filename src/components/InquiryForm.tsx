"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { submitInquiry } from "@/app/inquiry/actions";
import { sendGaEvent } from "@/lib/ga";
import {
  validateInquiry,
  type InquiryField,
  type InquiryFieldErrors,
  type InquiryState,
} from "@/lib/inquiry";
import { EMAIL_INFO, INTERESTS, TIMING_OPTIONS, type Interest } from "@/lib/site";

const initialState: InquiryState = {
  status: "idle",
  message: "",
  track: false,
  mailtoHref: "",
  nonce: "",
  fieldErrors: {},
};

const fieldOrder: InquiryField[] = [
  "name",
  "email",
  "phone",
  "interest",
  "timing",
  "message",
];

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
  const [clientErrors, setClientErrors] = useState<InquiryFieldErrors>({});

  const fieldErrors =
    Object.keys(clientErrors).length > 0
      ? clientErrors
      : state.status === "invalid"
        ? state.fieldErrors
        : {};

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

  useEffect(() => {
    if (state.status !== "invalid") return;
    const firstInvalid = fieldOrder.find((field) => state.fieldErrors[field]);
    if (!firstInvalid) return;
    const control = formRef.current?.elements.namedItem(firstInvalid);
    if (control instanceof HTMLElement) control.focus();
  }, [state]);

  const mailtoReady =
    state.status === "mailto" && state.mailtoHref.startsWith(`mailto:${EMAIL_INFO}?`);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    if (pending) {
      event.preventDefault();
      return;
    }

    const formData = new FormData(event.currentTarget);
    const parsed = validateInquiry({
      name: fieldValue(formData, "name"),
      email: fieldValue(formData, "email"),
      phone: fieldValue(formData, "phone"),
      interest: fieldValue(formData, "interest"),
      timing: fieldValue(formData, "timing"),
      message: fieldValue(formData, "message"),
      formId: fieldValue(formData, "form_id"),
    });

    if (!parsed.ok) {
      event.preventDefault();
      setClientErrors(parsed.fieldErrors);
      const firstInvalid = fieldOrder.find((field) => parsed.fieldErrors[field]);
      if (firstInvalid) {
        const control = event.currentTarget.elements.namedItem(firstInvalid);
        if (control instanceof HTMLElement) control.focus();
      }
      return;
    }

    setClientErrors({});
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      noValidate
      onSubmit={onSubmit}
      className="relative border border-line bg-white p-6 sm:p-8"
    >
      <p className="text-sm leading-6 text-muted">
        Required fields are marked. Your inquiry goes to {EMAIL_INFO}. Nothing is stored on this
        website.
      </p>
      <div className="mt-6 grid gap-5">
        <Field
          id={`${idPrefix}-name`}
          label="Name"
          required
          error={fieldErrors.name}
        >
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            aria-invalid={fieldErrors.name ? true : undefined}
            aria-describedby={fieldErrors.name ? `${idPrefix}-name-error` : undefined}
            className={inputClass}
          />
        </Field>
        <Field
          id={`${idPrefix}-email`}
          label="Email"
          required
          error={fieldErrors.email}
        >
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            aria-invalid={fieldErrors.email ? true : undefined}
            aria-describedby={fieldErrors.email ? `${idPrefix}-email-error` : undefined}
            className={inputClass}
          />
        </Field>
        <Field id={`${idPrefix}-phone`} label="Phone" error={fieldErrors.phone}>
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            aria-invalid={fieldErrors.phone ? true : undefined}
            aria-describedby={fieldErrors.phone ? `${idPrefix}-phone-error` : undefined}
            className={inputClass}
          />
        </Field>
        <Field
          id={`${idPrefix}-interest`}
          label="Space of interest"
          required
          error={fieldErrors.interest}
        >
          <select
            id={`${idPrefix}-interest`}
            name="interest"
            required
            defaultValue={defaultInterest}
            aria-invalid={fieldErrors.interest ? true : undefined}
            aria-describedby={
              fieldErrors.interest ? `${idPrefix}-interest-error` : undefined
            }
            className={inputClass}
          >
            {INTERESTS.map((interest) => (
              <option key={interest} value={interest}>
                {interest}
              </option>
            ))}
          </select>
        </Field>
        <Field id={`${idPrefix}-timing`} label="Timing" error={fieldErrors.timing}>
          <select
            id={`${idPrefix}-timing`}
            name="timing"
            defaultValue=""
            aria-invalid={fieldErrors.timing ? true : undefined}
            aria-describedby={fieldErrors.timing ? `${idPrefix}-timing-error` : undefined}
            className={inputClass}
          >
            <option value="">Select if you know</option>
            {TIMING_OPTIONS.map((timing) => (
              <option key={timing}>{timing}</option>
            ))}
          </select>
        </Field>
        <Field
          id={`${idPrefix}-message`}
          label="What you need"
          required
          error={fieldErrors.message}
        >
          <textarea
            id={`${idPrefix}-message`}
            name="message"
            required
            rows={5}
            aria-invalid={fieldErrors.message ? true : undefined}
            aria-describedby={
              fieldErrors.message ? `${idPrefix}-message-error` : undefined
            }
            className={`${inputClass} resize-y`}
            placeholder="Use, rough amount of space, and whether you need the building, the yard, or both."
          />
        </Field>
        <input type="hidden" name="form_id" value={idPrefix} />
        <button
          type="submit"
          disabled={pending}
          aria-busy={pending}
          aria-disabled={pending}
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
        {state.status === "invalid" && Object.keys(state.fieldErrors).length === 0 ? (
          <p role="alert" className="text-sm leading-6 text-ink">
            {state.message}
          </p>
        ) : null}
        {Object.keys(fieldErrors).length > 0 ? (
          <p role="alert" className="sr-only">
            {state.status === "invalid" && state.message
              ? state.message
              : fieldErrors[fieldOrder.find((field) => fieldErrors[field]) ?? "name"]}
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
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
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
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm leading-6 text-ink">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function fieldValue(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}
