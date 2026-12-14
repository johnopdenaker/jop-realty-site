import {
  ADDRESS_LINE,
  BUILDING_AREA,
  BUSINESS_NAME,
  CEILING,
  EMAIL_INFO,
  EMAIL_JEANNE,
  EMAIL_JOHN,
  LISTING_DESCRIPTION,
  LOCALITY,
  OVERHEAD_DOORS,
  PEDESTRIAN_DOORS,
  PHONE_SCHEMA,
  POSTAL_CODE,
  REGION,
  PHOTOS_PATH,
  SITE_URL,
  STREET,
  YARD_PATH,
  YARD_PHRASE,
} from "@/lib/site";

type Crumb = { name: string; path: string };

export function structuredData(
  pagePath: string,
  pageName: string,
  crumbs: Crumb[],
  faqs?: readonly { question: string; answer: string }[],
) {
  const pageUrl = pagePath === "/" ? `${SITE_URL}/` : `${SITE_URL}${pagePath}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#business`,
        name: BUSINESS_NAME,
        url: `${SITE_URL}/`,
        telephone: PHONE_SCHEMA,
        email: EMAIL_INFO,
        image: `${SITE_URL}/photos/front-building.jpg`,
        description: LISTING_DESCRIPTION,
        address: {
          "@type": "PostalAddress",
          streetAddress: STREET,
          addressLocality: LOCALITY,
          addressRegion: REGION,
          postalCode: POSTAL_CODE,
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 39.8343766,
          longitude: -75.3895614,
        },
        hasMap:
          "https://www.google.com/maps/search/?api=1&query=409+Wilson+Street%2C+Chester%2C+PA+19013",
        sameAs: ["https://www.google.com/maps?cid=12832906232625687569"],
        areaServed: {
          "@type": "City",
          name: "Chester",
          containedInPlace: { "@type": "State", name: "Pennsylvania" },
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: PHONE_SCHEMA,
            email: EMAIL_INFO,
            contactType: "leasing",
            availableLanguage: "English",
          },
          {
            "@type": "ContactPoint",
            email: EMAIL_JOHN,
            contactType: "leasing",
            name: "John",
          },
          {
            "@type": "ContactPoint",
            email: EMAIL_JEANNE,
            contactType: "leasing",
            name: "Jeanne",
          },
        ],
      },
      {
        "@type": "RealEstateListing",
        "@id": `${SITE_URL}/#listing`,
        name: ADDRESS_LINE,
        url: `${SITE_URL}/`,
        description: LISTING_DESCRIPTION,
        telephone: PHONE_SCHEMA,
        image: `${SITE_URL}/photos/front-building.jpg`,
        address: {
          "@type": "PostalAddress",
          streetAddress: STREET,
          addressLocality: LOCALITY,
          addressRegion: REGION,
          postalCode: POSTAL_CODE,
          addressCountry: "US",
        },
        floorSize: {
          "@type": "QuantitativeValue",
          value: 6000,
          unitCode: "FTK",
          unitText: "sq ft",
        },
        additionalProperty: [
          {
            "@type": "PropertyValue",
            name: "Building area",
            value: `${BUILDING_AREA} commercial and industrial building`,
          },
          {
            "@type": "PropertyValue",
            name: "Ceiling height",
            value: CEILING,
          },
          {
            "@type": "PropertyValue",
            name: "Overhead doors",
            value: OVERHEAD_DOORS,
          },
          {
            "@type": "PropertyValue",
            name: "Pedestrian doors",
            value: PEDESTRIAN_DOORS,
          },
          {
            "@type": "PropertyValue",
            name: "Security",
            value:
              "State-of-the-art 24/7 security system with interior motion sensors, police and fire dispatch, and interior and exterior cameras",
          },
          {
            "@type": "PropertyValue",
            name: "Lot",
            value: "Fenced and gated, with outdoor cameras",
          },
          {
            "@type": "PropertyValue",
            name: "Tractor-trailer access",
            value: "Accessible to all types of tractor trailers",
          },
          {
            "@type": "PropertyValue",
            name: "Outdoor yard",
            value: YARD_PHRASE,
          },
        ],
        provider: { "@id": `${SITE_URL}/#business` },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: BUSINESS_NAME,
        publisher: { "@id": `${SITE_URL}/#business` },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: pageName,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#listing` },
        primaryImageOfPage:
          pagePath === PHOTOS_PATH
            ? `${SITE_URL}/photos/front-building.jpg`
            : `${SITE_URL}${pagePath === YARD_PATH ? YARD_PATH : ""}/opengraph-image`,
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        ...(faqs?.length ? { hasPart: { "@id": `${pageUrl}#faq` } } : {}),
      },
      ...(faqs?.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${pageUrl}#faq`,
              url: pageUrl,
              isPartOf: { "@id": `${pageUrl}#webpage` },
              mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: crumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: crumb.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${crumb.path}`,
        })),
      },
    ],
  };
}
