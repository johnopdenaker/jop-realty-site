import Link from "next/link";
import {
  ADDRESS_LINE,
  BUSINESS_NAME,
  EMAIL_INFO,
  EMAIL_JEANNE,
  EMAIL_JOHN,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  PHOTOS_PATH,
  STREET,
  YARD_PATH,
} from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-mist">
      <div className="mx-auto grid w-full max-w-[1120px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl font-semibold tracking-[-0.03em] text-ink">
            {BUSINESS_NAME}
          </p>
          <address className="mt-4 text-[15px] leading-7 text-muted">
            {STREET}
            <br />
            Chester, PA 19013
          </address>
          <p className="mt-4 text-sm leading-6 text-muted">
            One commercial and industrial property. Inquiries go directly to the owner.
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-[15px]">
            <li>
              <a className="text-ink underline decoration-line underline-offset-4 hover:text-blue" href={`tel:${PHONE_TEL}`}>
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a className="text-ink underline decoration-line underline-offset-4 hover:text-blue" href={`mailto:${EMAIL_INFO}`}>
                {EMAIL_INFO}
              </a>
            </li>
            <li>
              <a className="text-ink underline decoration-line underline-offset-4 hover:text-blue" href={`mailto:${EMAIL_JOHN}`}>
                {EMAIL_JOHN}
              </a>
            </li>
            <li>
              <a className="text-ink underline decoration-line underline-offset-4 hover:text-blue" href={`mailto:${EMAIL_JEANNE}`}>
                {EMAIL_JEANNE}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
            On this site
          </p>
          <ul className="mt-4 space-y-2 text-[15px]">
            <li>
              <Link className="text-ink underline decoration-line underline-offset-4 hover:text-blue" href="/">
                Commercial industrial space in Chester, PA
              </Link>
            </li>
            <li>
              <Link className="text-ink underline decoration-line underline-offset-4 hover:text-blue" href={YARD_PATH}>
                Outdoor storage in Chester, PA
              </Link>
            </li>
            <li>
              <Link className="text-ink underline decoration-line underline-offset-4 hover:text-blue" href={PHOTOS_PATH}>
                Property photos
              </Link>
            </li>
            <li>
              <a
                className="text-ink underline decoration-line underline-offset-4 hover:text-blue"
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Directions to {ADDRESS_LINE}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto w-full max-w-[1120px] px-5 py-5 text-sm text-muted sm:px-8">
          © 2026 {BUSINESS_NAME}. {ADDRESS_LINE}.
        </p>
      </div>
    </footer>
  );
}
