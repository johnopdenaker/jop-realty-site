import type { Metadata } from "next";

/**
 * Standing facts for JOP Realty, LLC.
 * Do not add another phone number or a price. Describe ceilings only as
 * "20-ft ceiling height" or "20 ft ceilings".
 */

export const SITE_URL = "https://joprealty.com";

export const BUSINESS_NAME = "JOP Realty, LLC";

export const STREET = "409 Wilson Street";
export const LOCALITY = "Chester";
export const REGION = "PA";
export const POSTAL_CODE = "19013";
export const ADDRESS_LINE = `${STREET}, ${LOCALITY}, ${REGION} ${POSTAL_CODE}`;

export const PHONE_DISPLAY = "(610) 813-1014";
export const PHONE_TEL = "+16108131014";
export const PHONE_SCHEMA = "+1-610-813-1014";

export const EMAIL_INFO = "info@joprealty.com";
export const EMAIL_JOHN = "john@joprealty.com";
export const EMAIL_JEANNE = "jeanne@joprealty.com";

export const BUILDING_AREA = "6,000 sq ft";
export const CEILING = "20-ft ceiling height";
export const CEILING_ALT = "20 ft ceilings";
export const OVERHEAD_DOORS =
  "4 overhead doors (20 ft wide × 14 ft high: 3 front, 1 side)";
export const PEDESTRIAN_DOORS = "2 pedestrian doors";

/** Use this full phrase whenever the yard size is mentioned. */
export const YARD_PHRASE = "~23,000 sq ft outdoor yard";

/** Security and access facts. Keep this copy free of parenthetical notes. */
export const SECURITY_HIGHLIGHT =
  "The building is secured 24/7, the lot is fenced and gated, and the site is accessible to all types of tractor trailers.";
export const SECURITY_SYSTEM =
  "The building is secured with a state-of-the-art 24/7 security system featuring interior motion sensors, police and fire dispatch, and interior and exterior cameras.";
export const SECURITY_LOT = "The lot is fenced and gated, with outdoor cameras.";
export const TRAILER_ACCESS = "The site is accessible to all types of tractor trailers.";

export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=409+Wilson+Street%2C+Chester%2C+PA+19013";

export const HOME_TITLE = "Commercial Industrial Space Chester PA";
export const HOME_DESCRIPTION =
  "Commercial industrial space in Chester, PA. Warehouse space near Philadelphia, flex space near I-95, and outdoor storage in Chester, PA. (610) 813-1014.";

export const YARD_PATH = "/outdoor-storage-chester-pa";
export const YARD_TITLE = "Outdoor Storage Chester PA";
export const YARD_DESCRIPTION =
  "Outdoor storage in Chester, PA at 409 Wilson Street: a ~23,000 sq ft fenced and gated yard, accessible to all types of tractor trailers. Call (610) 813-1014.";

export const PHOTOS_PATH = "/photos";
export const PHOTOS_TITLE = "Property Photos Chester PA";
export const PHOTOS_DESCRIPTION =
  "Exterior, interior, overhead door, and outdoor yard photos of the property at 409 Wilson Street, Chester, PA 19013. Call (610) 813-1014.";

export const LISTING_DESCRIPTION = `${BUILDING_AREA} commercial and industrial building at ${ADDRESS_LINE}, with ${CEILING}, ${OVERHEAD_DOORS}, ${PEDESTRIAN_DOORS}, and a ${YARD_PHRASE}. ${SECURITY_HIGHLIGHT}`;

export const containerClass = "mx-auto w-full max-w-[1120px] px-5 sm:px-8";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | JOP Realty`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: BUSINESS_NAME,
      title: fullTitle,
      description,
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export const INTERESTS = [
  "Warehouse or industrial",
  "Flex or shop",
  "Outdoor storage",
  "Building and yard together",
  "Not sure yet",
] as const;

export const TIMING_OPTIONS = [
  "As soon as space is available",
  "Within the next few months",
  "Planning further ahead",
] as const;

export type Interest = (typeof INTERESTS)[number];

export const ACCESS = [
  {
    name: "I-95",
    detail:
      "Regional highway access south of Philadelphia and toward Wilmington, Delaware.",
  },
  {
    name: "I-476 (Blue Route)",
    detail:
      "The Blue Route connects Chester and Delaware County with the Main Line and points north.",
  },
  {
    name: "US-322",
    detail:
      "East-west access across Delaware County, continuing to the Commodore Barry Bridge.",
  },
  {
    name: "Commodore Barry Bridge",
    detail:
      "US-322 crosses the Delaware River between Chester and Gloucester County, New Jersey.",
  },
  {
    name: "Philadelphia International Airport (PHL)",
    detail: "PHL is nearby along I-95 from this Chester address.",
  },
] as const;
