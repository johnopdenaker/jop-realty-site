import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PHONE_DISPLAY, PHONE_TEL, PHOTOS_PATH, YARD_PATH } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader current="home" />
      <main id="main" className="mx-auto w-full max-w-[1120px] flex-1 px-5 py-24 sm:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
          404
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-ink">
          That page is not on this site
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
          The property information lives on the homepage, the{" "}
          <Link href={PHOTOS_PATH} className="font-semibold text-blue underline decoration-line underline-offset-4">
            photos
          </Link>{" "}
          page, and the{" "}
          <Link href={YARD_PATH} className="font-semibold text-blue underline decoration-line underline-offset-4">
            outdoor storage
          </Link>{" "}
          page.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center bg-blue px-5 text-sm font-semibold text-white hover:bg-navy"
          >
            Go to the homepage
          </Link>
          <a
            href={`tel:${PHONE_TEL}`}
            className="inline-flex min-h-12 items-center justify-center border border-line px-5 text-sm font-semibold text-ink"
          >
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
