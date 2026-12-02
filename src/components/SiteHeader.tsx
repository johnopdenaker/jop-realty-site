import Link from "next/link";
import {
  BUSINESS_NAME,
  PHONE_DISPLAY,
  PHONE_TEL,
  PHOTOS_PATH,
  YARD_PATH,
} from "@/lib/site";

export function SiteHeader({
  current,
}: {
  current: "home" | "yard" | "photos";
}) {
  const inquireHref =
    current === "yard"
      ? `${YARD_PATH}#inquire`
      : current === "photos"
        ? `${PHOTOS_PATH}#inquire`
        : "/#inquire";

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur-sm">
      <div className="h-1 bg-blue" aria-hidden="true" />
      <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center justify-between gap-x-6 gap-y-4 px-5 py-4 sm:px-8">
        <Link href="/" className="block min-w-0" aria-label={`${BUSINESS_NAME}, home`}>
          <span className="block font-display text-[1.35rem] font-semibold leading-none tracking-[-0.03em] text-ink">
            JOP Realty
          </span>
          <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
            LLC · Chester, PA
          </span>
        </Link>
        <a
          href={`tel:${PHONE_TEL}`}
          className="order-2 inline-flex min-h-11 items-center justify-center border border-blue px-3 py-2 text-sm font-semibold text-blue hover:bg-mist sm:order-3"
        >
          Call {PHONE_DISPLAY}
        </a>
        <nav
          aria-label="Primary"
          className="order-3 flex w-full gap-6 overflow-x-auto sm:order-2 sm:w-auto"
        >
          <Link
            href="/#property"
            className="shrink-0 py-1 text-sm font-semibold text-ink hover:text-blue"
          >
            Property
          </Link>
          <Link
            href={YARD_PATH}
            aria-current={current === "yard" ? "page" : undefined}
            className={`shrink-0 py-1 text-sm font-semibold hover:text-blue ${
              current === "yard" ? "text-blue" : "text-ink"
            }`}
          >
            Outdoor storage
          </Link>
          <Link
            href={PHOTOS_PATH}
            aria-current={current === "photos" ? "page" : undefined}
            className={`shrink-0 py-1 text-sm font-semibold hover:text-blue ${
              current === "photos" ? "text-blue" : "text-ink"
            }`}
          >
            Photos
          </Link>
          <Link
            href={inquireHref}
            className="shrink-0 py-1 text-sm font-semibold text-ink hover:text-blue"
          >
            Inquire
          </Link>
        </nav>
      </div>
    </header>
  );
}
