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
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label={`${BUSINESS_NAME}, home`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="124 24.7 752 950.3"
            aria-hidden="true"
            className="block h-9 w-auto shrink-0"
          >
            <defs>
              <linearGradient id="jop-building-gradient">
                <stop stopColor="#ef4136" offset="0" />
                <stop stopColor="#fbb040" offset="1" />
              </linearGradient>
            </defs>
            <g fill="url(#jop-building-gradient)">
              <polygon points="565,922.1 563.3,922.2 562,922.1 562,922.2 124,936.8 124,975 562.3,975 565.2,975 876,975 876,936.8 565,922.3" />
              <polygon points="565,795.8 124,845.2 124,883.7 565,849" />
              <polygon points="565,666.2 124,751.2 124,789.7 565,719.4" />
              <polygon points="565,539.9 124,659.6 124,698.1 565,593.1" />
              <polygon points="565,406.9 124,563.1 124,601.7 565,460.1" />
              <polygon points="565,280.6 124,471.6 124,510.1 565,333.8" />
              <polygon points="565,151 124,377.5 124,416.1 565,204.2" />
              <polygon points="565,27.1 565,24.7 563.3,25.7 562,24.7 562,26.4 124,286 124,324.5 563.5,78.8 876,324.5 876,286" />
            </g>
          </svg>
          <span>
            <span className="block font-display text-[1.35rem] font-semibold leading-none tracking-[-0.03em] text-ink">
              JOP Realty
            </span>
            <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
              LLC · Chester, PA
            </span>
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
