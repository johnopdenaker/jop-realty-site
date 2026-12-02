import type { Metadata } from "next";
import Link from "next/link";
import { AccessPoints } from "@/components/AccessPoints";
import { InquireSection } from "@/components/InquireSection";
import { JsonLd } from "@/components/JsonLd";
import { PhotoGrid, PropertyPhoto } from "@/components/PropertyPhoto";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SpecGrid } from "@/components/SpecGrid";
import { outdoorYardPhotoIds, overheadAspectRatio, photo, photos } from "@/lib/photos";
import { structuredData } from "@/lib/structured-data";
import {
  ADDRESS_LINE,
  BUSINESS_NAME,
  containerClass,
  pageMetadata,
  PHONE_DISPLAY,
  PHONE_TEL,
  PHOTOS_PATH,
  YARD_DESCRIPTION,
  YARD_PATH,
  YARD_PHRASE,
  YARD_TITLE,
} from "@/lib/site";

export const metadata: Metadata = pageMetadata(YARD_TITLE, YARD_DESCRIPTION, YARD_PATH);

export default function OutdoorStoragePage() {
  return (
    <>
      <JsonLd
        data={structuredData(YARD_PATH, `${YARD_TITLE} | JOP Realty`, [
          { name: "Home", path: "/" },
          { name: "Outdoor storage", path: YARD_PATH },
        ])}
      />
      <SiteHeader current="yard" />
      <main id="main">
        <section className="bg-white" aria-labelledby="yard-hero-heading">
          <div className={`${containerClass} py-6`}>
            <nav aria-label="Breadcrumb" className="text-sm text-muted">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="underline decoration-line underline-offset-4 hover:text-blue">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-ink">Outdoor storage</li>
              </ol>
            </nav>
          </div>
          <div
            className={`${containerClass} grid items-center gap-12 pb-16 sm:pb-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28`}
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
                {ADDRESS_LINE}
              </p>
              <h1
                id="yard-hero-heading"
                className="mt-4 max-w-3xl font-display text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.035em] text-ink sm:text-6xl"
              >
                Outdoor storage in Chester, PA
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
                {BUSINESS_NAME} leases outdoor storage Chester PA from one address: a{" "}
                {YARD_PHRASE} for trucks, trailers, containers, and equipment.
              </p>
              <p className="mt-4 max-w-xl text-lg leading-8 text-muted">
                The yard is part of the same property as the 6,000 sq ft building. It is
                not a storage chain, and you speak with the owner.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#inquire"
                  className="inline-flex min-h-12 items-center justify-center bg-blue px-5 text-sm font-semibold text-white hover:bg-navy"
                >
                  Inquire about the yard
                </a>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex min-h-12 items-center justify-center border border-line px-5 text-sm font-semibold text-ink hover:border-blue hover:text-blue"
                >
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            </div>
            <PropertyPhoto photo={photo("side-yard")} layout="hero" priority />
          </div>
        </section>

        <section className="border-t border-line bg-mist" aria-labelledby="yard-detail-heading">
          <div className={`${containerClass} py-20 sm:py-28`}>
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
                The yard
              </p>
              <h2
                id="yard-detail-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl"
              >
                The yard at this address
              </h2>
              <p className="mt-5 font-display text-2xl font-semibold tracking-[-0.03em] text-ink">
                {YARD_PHRASE}
              </p>
              <p className="mt-4 text-lg leading-8 text-muted">
                Not all of the yard is necessarily available. Contact us for current
                availability.
              </p>
            </div>
            <ul className="mt-12 grid gap-4 md:grid-cols-3">
              <li className="border border-line bg-white p-6">
                <h3 className="font-display text-xl font-semibold text-ink">Trucks and trailers</h3>
                <p className="mt-3 text-[15px] leading-7 text-muted">
                  Yard area for commercial vehicles, box trucks, and trailers. The lot is
                  fenced and gated, with outdoor cameras, and the site is accessible to all
                  types of tractor trailers.
                </p>
              </li>
              <li className="border border-line bg-white p-6">
                <h3 className="font-display text-xl font-semibold text-ink">Containers and equipment</h3>
                <p className="mt-3 text-[15px] leading-7 text-muted">
                  Outdoor space for shipping containers, equipment, and materials.
                </p>
              </li>
              <li className="border border-line bg-white p-6">
                <h3 className="font-display text-xl font-semibold text-ink">Pair it with the building</h3>
                <p className="mt-3 text-[15px] leading-7 text-muted">
                  Ask about combining the yard with indoor warehouse or flex space at
                  this address.
                </p>
              </li>
            </ul>
          </div>
        </section>

        <section className="border-t border-line bg-white" aria-labelledby="doors-heading">
          <div className={`${containerClass} py-20 sm:py-28`}>
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
                On the ground
              </p>
              <h2
                id="doors-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl"
              >
                Yard and overhead doors
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted">
                The front yard, the shop front, and overhead views of the lot. The building
                has 4 overhead doors (20 ft wide × 14 ft high: 3 front, 1 side).
              </p>
              <Link
                href={PHOTOS_PATH}
                className="mt-6 inline-block text-sm font-semibold text-blue underline decoration-line underline-offset-4"
              >
                View all property photos
              </Link>
            </div>
            <div className="mt-10 grid gap-6">
              <PhotoGrid
                photos={photos(outdoorYardPhotoIds.slice(0, 2))}
                layout="feature"
                columns={2}
                aspectRatio="16 / 9"
              />
              <PhotoGrid
                photos={photos(outdoorYardPhotoIds.slice(2))}
                layout="feature"
                columns={2}
                aspectRatio={overheadAspectRatio}
              />
            </div>
          </div>
        </section>

        <section
          id="property"
          className="scroll-mt-28 border-t border-line bg-white"
          aria-labelledby="building-heading"
        >
          <div className={`${containerClass} py-20 sm:py-28`}>
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
                Same property
              </p>
              <h2
                id="building-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl"
              >
                The building beside the yard
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted">
                Outdoor storage at this address sits with commercial industrial space in
                Chester, PA: warehouse space near Philadelphia and flex space near I-95
                under a 20-ft ceiling height.
              </p>
              <Link
                href="/"
                className="mt-6 inline-block text-sm font-semibold text-blue underline decoration-line underline-offset-4"
              >
                Back to the property homepage
              </Link>
            </div>
            <div className="mt-10">
              <SpecGrid yardFirst />
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-white" aria-labelledby="yard-access-heading">
          <div className={`${containerClass} py-20 sm:py-28`}>
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
                Access
              </p>
              <h2
                id="yard-access-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl"
              >
                Reach the yard from the regional highways
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted">
                The yard is at {ADDRESS_LINE}, in Delaware County, south of Philadelphia.
              </p>
            </div>
            <div className="mt-10">
              <AccessPoints />
            </div>
          </div>
        </section>

        <InquireSection
          heading="Ask about outdoor storage"
          intro="Tell us what you need to park or store, roughly how much of the yard you have in mind, and your timing. We reply directly."
          defaultInterest="Outdoor storage"
          idPrefix="yard-inquiry"
        />
      </main>
      <SiteFooter />
    </>
  );
}
