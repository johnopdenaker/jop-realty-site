import type { Metadata } from "next";
import Link from "next/link";
import { InquireSection } from "@/components/InquireSection";
import { JsonLd } from "@/components/JsonLd";
import { PhotoGrid } from "@/components/PropertyPhoto";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { structuredData } from "@/lib/structured-data";
import {
  exteriorPhotoIds,
  interiorPhotoIds,
  overheadAspectRatio,
  photos,
  yardPhotoIds,
} from "@/lib/photos";
import {
  ADDRESS_LINE,
  containerClass,
  pageMetadata,
  PHOTOS_DESCRIPTION,
  PHOTOS_PATH,
  PHOTOS_TITLE,
  YARD_PATH,
} from "@/lib/site";

const metadataBase = pageMetadata(PHOTOS_TITLE, PHOTOS_DESCRIPTION, PHOTOS_PATH);

export const metadata: Metadata = {
  ...metadataBase,
  openGraph: {
    ...metadataBase.openGraph,
    images: [
      {
        url: "/photos/front-building.jpg",
        width: 1200,
        height: 675,
        alt: "Front of the building at 409 Wilson Street, Chester, PA",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    ...metadataBase.twitter,
    images: [
      {
        url: "/photos/front-building.jpg",
        width: 1200,
        height: 675,
        alt: "Front of the building at 409 Wilson Street, Chester, PA",
        type: "image/jpeg",
      },
    ],
  },
};

const groups = [
  {
    id: "exterior",
    eyebrow: "Exterior",
    heading: "The building",
    intro:
      "Street-level views of the metal building at 409 Wilson Street, including the three overhead doors on the front.",
    ids: exteriorPhotoIds,
  },
  {
    id: "yard",
    eyebrow: "Yard and overhead doors",
    heading: "The yard and the doors",
    intro:
      "The paved yard, the side of the property, and overhead views of the building and lot. Each overhead door is 20 ft wide × 14 ft high: 3 on the front and 1 on the side.",
    ids: yardPhotoIds,
  },
  {
    id: "interior",
    eyebrow: "Interior",
    heading: "Inside the building",
    intro:
      "The open shop floor and a 20-ft ceiling height. The building is 6,000 sq ft, with 2 pedestrian doors in addition to the overhead doors.",
    ids: interiorPhotoIds,
  },
] as const;

export default function PhotosPage() {
  return (
    <>
      <JsonLd
        data={structuredData(PHOTOS_PATH, `${PHOTOS_TITLE} | JOP Realty`, [
          { name: "Home", path: "/" },
          { name: "Photos", path: PHOTOS_PATH },
        ])}
      />
      <SiteHeader current="photos" />
      <main id="main">
        <section className="bg-white" aria-labelledby="photos-heading">
          <div className={`${containerClass} py-6`}>
            <nav aria-label="Breadcrumb" className="text-sm text-muted">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="underline decoration-line underline-offset-4 hover:text-blue">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-ink">Photos</li>
              </ol>
            </nav>
          </div>
          <div className={`${containerClass} pb-16 sm:pb-20`}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
              {ADDRESS_LINE}
            </p>
            <h1
              id="photos-heading"
              className="mt-4 max-w-3xl font-display text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.035em] text-ink sm:text-6xl"
            >
              Property photos
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              Exterior, overhead door, interior, and outdoor yard photos of the property
              at {ADDRESS_LINE}. Contact us to ask about current availability.
            </p>
            <p className="mt-4 text-sm leading-6 text-muted">
              <Link href="/" className="font-semibold text-blue underline decoration-line underline-offset-4">
                Property details
              </Link>
              <span aria-hidden="true"> · </span>
              <Link
                href={YARD_PATH}
                className="font-semibold text-blue underline decoration-line underline-offset-4"
              >
                Outdoor storage
              </Link>
            </p>
          </div>
        </section>

        {groups.map((group, index) => (
          <section
            key={group.id}
            id={group.id}
            className={`border-t border-line ${index % 2 === 0 ? "bg-mist" : "bg-white"}`}
            aria-labelledby={`${group.id}-heading`}
          >
            <div className={`${containerClass} py-16 sm:py-24`}>
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
                  {group.eyebrow}
                </p>
                <h2
                  id={`${group.id}-heading`}
                  className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl"
                >
                  {group.heading}
                </h2>
                <p className="mt-5 text-lg leading-8 text-muted">{group.intro}</p>
              </div>
              <div className="mt-10 grid gap-6">
                {group.id === "yard" ? (
                  <>
                    <PhotoGrid photos={photos(group.ids.slice(0, 3))} />
                    <PhotoGrid
                      photos={photos(group.ids.slice(3))}
                      aspectRatio={overheadAspectRatio}
                    />
                  </>
                ) : (
                  <PhotoGrid photos={photos(group.ids)} />
                )}
              </div>
            </div>
          </section>
        ))}

        <InquireSection
          heading="Ask about this property"
          intro="Tell us the use you have in mind, your timing, and whether you need the building, the yard, or both."
          defaultInterest="Not sure yet"
          idPrefix="photos-inquiry"
        />
      </main>
      <SiteFooter />
    </>
  );
}
