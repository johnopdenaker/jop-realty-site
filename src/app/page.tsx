import type { Metadata } from "next";
import Link from "next/link";
import { AccessPoints } from "@/components/AccessPoints";
import { InquireSection } from "@/components/InquireSection";
import { JsonLd } from "@/components/JsonLd";
import { PhotoGrid, PropertyPhoto } from "@/components/PropertyPhoto";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SpecGrid } from "@/components/SpecGrid";
import { homepageGalleryIds, overheadAspectRatio, photo, photos } from "@/lib/photos";
import { structuredData } from "@/lib/structured-data";
import {
  ADDRESS_LINE,
  BUSINESS_NAME,
  containerClass,
  HOME_DESCRIPTION,
  HOME_TITLE,
  pageMetadata,
  PHONE_DISPLAY,
  PHONE_TEL,
  PHOTOS_PATH,
  SECURITY_HIGHLIGHT,
  YARD_PATH,
  YARD_PHRASE,
} from "@/lib/site";

export const metadata: Metadata = pageMetadata(HOME_TITLE, HOME_DESCRIPTION, "/");

const faqs = [
  {
    question: "Where is the property?",
    answer: `${BUSINESS_NAME} owns one property at ${ADDRESS_LINE}, in Delaware County, south of Philadelphia.`,
  },
  {
    question: "What are the building specifications?",
    answer:
      `The commercial and industrial building is 6,000 sq ft, with a 20-ft ceiling height, 4 overhead doors (20 ft wide × 14 ft high: 3 front, 1 side), and 2 pedestrian doors. ${SECURITY_HIGHLIGHT}`,
  },
  {
    question: "How large is the outdoor yard?",
    answer: `The property includes a ${YARD_PHRASE}. Ask which portion is available.`,
  },
  {
    question: "Which roads serve 409 Wilson Street?",
    answer:
      "The site has access via I-95, 291 (Industrial Highway), I-476 (Blue Route), and US-322. The Commodore Barry Bridge carries US-322 into New Jersey, and Philadelphia International Airport (PHL) is nearby along I-95.",
  },
  {
    question: "Can the building and yard be leased together?",
    answer:
      "Yes. Ask about warehouse or flex space inside the building together with outdoor storage on the same property. Availability changes.",
  },
  {
    question: "How do I ask about availability?",
    answer: `Email info@joprealty.com, john@joprealty.com, or jeanne@joprealty.com, or call ${PHONE_DISPLAY}. The inquiry form sends your message to info@joprealty.com.`,
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={structuredData(
          "/",
          `${HOME_TITLE} | JOP Realty`,
          [{ name: "Home", path: "/" }],
          faqs,
        )}
      />
      <SiteHeader current="home" />
      <main id="main">
        <section className="bg-white" aria-labelledby="hero-heading">
          <div
            className={`${containerClass} grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-28`}
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
                {ADDRESS_LINE}
              </p>
              <h1
                id="hero-heading"
                className="mt-4 max-w-3xl font-display text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.035em] text-ink sm:text-6xl"
              >
                Commercial Industrial space in Chester, PA
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
                {BUSINESS_NAME} owns and leases a 6,000 sq ft building at {ADDRESS_LINE}.
                It is warehouse space near Philadelphia and flex space near I-95, with a{" "}
                {YARD_PHRASE} on the same site. {SECURITY_HIGHLIGHT}
              </p>
              <p className="mt-4 max-w-xl text-lg leading-8 text-muted">
                You deal with the owner. There is one property here, not a set of listings
                across the region.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#inquire"
                  className="inline-flex min-h-12 items-center justify-center bg-blue px-5 text-sm font-semibold text-white hover:bg-navy"
                >
                  Inquire about space
                </a>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex min-h-12 items-center justify-center border border-line px-5 text-sm font-semibold text-ink hover:border-blue hover:text-blue"
                >
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            </div>
            <PropertyPhoto photo={photo("front-building")} layout="hero" priority />
          </div>
        </section>

        <section
          id="property"
          className="scroll-mt-28 border-t border-line bg-mist"
          aria-labelledby="property-heading"
        >
          <div className={`${containerClass} py-20 sm:py-28`}>
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
                Verified specifications
              </p>
              <h2
                id="property-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl"
              >
                The building at 409 Wilson Street
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted">
                These are the specifications we publish for this commercial industrial
                space in Chester, PA. We do not add measurements beyond this list.
              </p>
            </div>
            <div className="mt-10">
              <SpecGrid />
            </div>
          </div>
        </section>

        <section className="bg-white" aria-labelledby="use-heading">
          <div
            className={`${containerClass} grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:gap-16`}
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
                Warehouse and flex
              </p>
              <h2
                id="use-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl"
              >
                Warehouse space near Philadelphia, with room to work
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted">
                The building works as warehouse space near Philadelphia for storage and
                staging, and as flex space near I-95 for a shop or a mixed operation.
                Overhead doors face the front and the side, with pedestrian doors for
                daily access. The site is accessible to all types of tractor trailers,
                and the building is secured 24/7 with interior and exterior cameras.
              </p>
              <p className="mt-4 text-lg leading-8 text-muted">
                Interior volume is a {`20-ft ceiling height`} — 20 ft ceilings suited to
                commercial and industrial use.
              </p>
            </div>
            <div className="grid gap-6">
              <PropertyPhoto photo={photo("indoors")} layout="feature" />
              <PropertyPhoto photo={photo("ceiling")} layout="feature" />
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-white" aria-labelledby="access-heading">
          <div className={`${containerClass} py-20 sm:py-28`}>
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
                Location
              </p>
              <h2
                id="access-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl"
              >
                Highway access from Chester
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted">
                409 Wilson Street sits in Chester, Delaware County, along the industrial
                corridor south of Philadelphia.
              </p>
            </div>
            <div className="mt-10">
              <AccessPoints />
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-mist" aria-labelledby="yard-heading">
          <div
            className={`${containerClass} grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:gap-16`}
          >
            <PropertyPhoto photo={photo("front-yard-spaces")} layout="feature" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
                Same address
              </p>
              <h2
                id="yard-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl"
              >
                Outdoor storage in Chester, PA
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted">
                Outdoor storage Chester PA is this yard: a {YARD_PHRASE} for trucks,
                trailers, containers, and equipment. It shares the building address, and
                you can ask about using them together.
              </p>
              <Link
                href={YARD_PATH}
                className="mt-8 inline-flex min-h-12 items-center justify-center border border-blue px-5 text-sm font-semibold text-blue hover:bg-white"
              >
                View outdoor storage in Chester, PA
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-white" aria-labelledby="gallery-heading">
          <div className={`${containerClass} py-20 sm:py-28`}>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
                  Photographs
                </p>
                <h2
                  id="gallery-heading"
                  className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl"
                >
                  Exterior, doors, interior, and yard
                </h2>
                <p className="mt-5 text-lg leading-8 text-muted">
                  A short set of photos from the property. The full set is on the photos
                  page.
                </p>
              </div>
              <Link
                href={PHOTOS_PATH}
                className="inline-flex min-h-12 shrink-0 items-center justify-center border border-blue px-5 text-sm font-semibold text-blue hover:bg-mist"
              >
                View all property photos
              </Link>
            </div>
            <div className="mt-10 grid gap-6">
              <PhotoGrid
                photos={photos(homepageGalleryIds.slice(0, 4))}
                columns={2}
                aspectRatio="16 / 9"
              />
              <PhotoGrid
                photos={photos(homepageGalleryIds.slice(4))}
                columns={2}
                aspectRatio={overheadAspectRatio}
              />
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-white" aria-labelledby="faq-heading">
          <div className={`${containerClass} py-20 sm:py-28`}>
            <h2
              id="faq-heading"
              className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl"
            >
              Questions we answer directly
            </h2>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer items-start justify-between gap-6">
                    <h3 className="font-display text-lg font-semibold text-ink">{faq.question}</h3>
                    <span aria-hidden="true" className="mt-1 text-blue group-open:hidden">
                      +
                    </span>
                    <span aria-hidden="true" className="mt-1 hidden text-blue group-open:inline">
                      −
                    </span>
                  </summary>
                  <p className="mt-3 max-w-3xl pr-8 text-[15px] leading-7 text-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <InquireSection
          heading="Leasing inquiries"
          intro="Tell us the use you have in mind, your timing, and whether you need the building, the yard, or both. We reply from the addresses below."
          defaultInterest="Warehouse or industrial"
          idPrefix="home-inquiry"
        />
      </main>
      <SiteFooter />
    </>
  );
}
