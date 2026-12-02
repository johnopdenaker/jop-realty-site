import { InquiryForm } from "@/components/InquiryForm";
import {
  ADDRESS_LINE,
  BUSINESS_NAME,
  containerClass,
  EMAIL_INFO,
  EMAIL_JEANNE,
  EMAIL_JOHN,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  STREET,
  type Interest,
} from "@/lib/site";

export function InquireSection({
  heading,
  intro,
  defaultInterest,
  idPrefix,
}: {
  heading: string;
  intro: string;
  defaultInterest: Interest;
  idPrefix: string;
}) {
  return (
    <section id="inquire" className="scroll-mt-28 bg-mist" aria-labelledby="inquire-heading">
      <div className={`${containerClass} grid gap-12 py-20 sm:py-28 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16`}>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
            Direct owner contact
          </p>
          <h2
            id="inquire-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-muted">{intro}</p>
          <a
            href={`tel:${PHONE_TEL}`}
            className="mt-8 inline-flex min-h-12 items-center justify-center bg-blue px-5 text-sm font-semibold text-white hover:bg-navy"
          >
            Call {PHONE_DISPLAY}
          </a>
          <dl className="mt-8 space-y-4 text-[15px]">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                General and leasing
              </dt>
              <dd className="mt-1">
                <a className="font-semibold text-ink underline decoration-line underline-offset-4 hover:text-blue" href={`mailto:${EMAIL_INFO}`}>
                  {EMAIL_INFO}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                John
              </dt>
              <dd className="mt-1">
                <a className="font-semibold text-ink underline decoration-line underline-offset-4 hover:text-blue" href={`mailto:${EMAIL_JOHN}`}>
                  {EMAIL_JOHN}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                Jeanne
              </dt>
              <dd className="mt-1">
                <a className="font-semibold text-ink underline decoration-line underline-offset-4 hover:text-blue" href={`mailto:${EMAIL_JEANNE}`}>
                  {EMAIL_JEANNE}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                Location
              </dt>
              <dd className="mt-1">
                <address className="leading-7 text-ink">
                  {BUSINESS_NAME}
                  <br />
                  {STREET}
                  <br />
                  Chester, PA 19013
                </address>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-semibold text-blue underline decoration-line underline-offset-4"
                >
                  Open {ADDRESS_LINE} in Google Maps
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <InquiryForm defaultInterest={defaultInterest} idPrefix={idPrefix} />
      </div>
    </section>
  );
}
