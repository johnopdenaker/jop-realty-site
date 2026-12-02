/**
 * Photographs of 409 Wilson Street, downloaded from https://joprealty.com/photos/.
 * `alt` is the accessible description shown to screen readers and search engines.
 * `caption` and `label` are source notes only and are not rendered under photos.
 * Ceiling copy uses "20-ft ceiling height" or "20 ft ceilings" only.
 */

export type PropertyPhoto = {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  label: string;
};

export const propertyPhotos = [
  {
    id: "entrance",
    src: "/photos/entrance.jpg",
    width: 1200,
    height: 675,
    alt: "Paved entrance and yard at 409 Wilson Street, Chester, PA.",
    caption: "Main entrance at 409 Wilson Street",
    label: "Exterior",
  },
  {
    id: "front-building",
    src: "/photos/front-building.jpg",
    width: 1200,
    height: 675,
    alt: "Front of the metal building at 409 Wilson Street, with three overhead doors and the paved yard.",
    caption: "Front of the building",
    label: "Exterior",
  },
  {
    id: "right-front",
    src: "/photos/right-front.jpg",
    width: 1200,
    height: 675,
    alt: "Right front of the building at 409 Wilson Street, with an overhead door and the paved yard.",
    caption: "Right front view of the building",
    label: "Exterior",
  },
  {
    id: "shop-front-building",
    src: "/photos/shop-front-building.jpg",
    width: 1200,
    height: 781,
    alt: "Front of the shop building with three overhead doors and a pedestrian door.",
    caption: "Shop building front",
    label: "Overhead doors",
  },
  {
    id: "front-yard-spaces",
    src: "/photos/front-yard-spaces.jpg",
    width: 1200,
    height: 675,
    alt: "Front yard and marked parking spaces at 409 Wilson Street.",
    caption: "Front yard spaces",
    label: "Outdoor yard",
  },
  {
    id: "front-space",
    src: "/photos/front-space.jpg",
    width: 1200,
    height: 675,
    alt: "Paved front yard at 409 Wilson Street, looking across the parking area.",
    caption: "Front yard",
    label: "Outdoor yard",
  },
  {
    id: "side-yard",
    src: "/photos/side-yard.jpg",
    width: 1200,
    height: 675,
    alt: "Side yard beside the building at 409 Wilson Street, with paved area and open ground.",
    caption: "Side yard",
    label: "Outdoor yard",
  },
  {
    id: "shop-overhead-outside",
    src: "/photos/shop-overhead-outside.jpg",
    width: 1200,
    height: 1123,
    alt: "Overhead aerial of the shop building and outdoor yard at 409 Wilson Street, along Wilson Street.",
    caption: "Overhead view of the shop and yard",
    label: "Overhead view",
  },
  {
    id: "outdoor-overhead-door",
    src: "/photos/outdoor-overhead-door.jpg",
    width: 1200,
    height: 1137,
    alt: "Overhead aerial of the building and paved outdoor yard beside Wilson Street.",
    caption: "Overhead view of the yard and building",
    label: "Overhead view",
  },
  {
    id: "entering-view-inside",
    src: "/photos/entering-view-inside.jpg",
    width: 1200,
    height: 675,
    alt: "View entering the open shop interior at 409 Wilson Street.",
    caption: "View entering the building",
    label: "Interior",
  },
  {
    id: "indoors",
    src: "/photos/indoors.jpg",
    width: 1200,
    height: 675,
    alt: "Open interior space with 20 ft ceilings and overhead doors at the front of the building.",
    caption: "Open interior space",
    label: "Interior",
  },
  {
    id: "ceiling",
    src: "/photos/ceiling.jpg",
    width: 1200,
    height: 675,
    alt: "Interior of the building showing the 20-ft ceiling height, steel framing, and overhead doors.",
    caption: "20-ft ceiling height",
    label: "Interior",
  },
  {
    id: "view-from-office-door",
    src: "/photos/view-from-office-door.jpg",
    width: 1200,
    height: 675,
    alt: "View from the office door across the shop floor toward the overhead doors.",
    caption: "View from the office door",
    label: "Interior",
  },
  {
    id: "shop-bathroom",
    src: "/photos/shop-bathroom.jpg",
    width: 1200,
    height: 675,
    alt: "Shop bathroom inside the building at 409 Wilson Street.",
    caption: "Shop bathroom",
    label: "Interior",
  },
] as const satisfies readonly PropertyPhoto[];

export type PhotoId = (typeof propertyPhotos)[number]["id"];

export function photo(id: PhotoId): PropertyPhoto {
  const match = propertyPhotos.find((item) => item.id === id);
  if (!match) {
    throw new Error(`Missing property photo: ${id}`);
  }
  return match;
}

export function photos(ids: readonly PhotoId[]): PropertyPhoto[] {
  return ids.map((id) => photo(id));
}

export const exteriorPhotoIds = [
  "entrance",
  "front-building",
  "right-front",
  "shop-front-building",
] as const satisfies readonly PhotoId[];

export const yardPhotoIds = [
  "front-yard-spaces",
  "front-space",
  "side-yard",
  "shop-overhead-outside",
  "outdoor-overhead-door",
] as const satisfies readonly PhotoId[];

export const interiorPhotoIds = [
  "entering-view-inside",
  "indoors",
  "ceiling",
  "view-from-office-door",
  "shop-bathroom",
] as const satisfies readonly PhotoId[];

/**
 * Homepage gallery. The first four share a 16:9 frame.
 * The last two are overhead photos and use `overheadAspectRatio`.
 * Large feature photos are shown elsewhere on the page.
 */
export const homepageGalleryIds = [
  "right-front",
  "side-yard",
  "entering-view-inside",
  "shop-front-building",
  "shop-overhead-outside",
  "outdoor-overhead-door",
] as const satisfies readonly PhotoId[];

/** Shared frame for the two overhead photos so a row of borders lines up. */
export const overheadAspectRatio = "1200 / 1137";

/** First pair is framed 16:9. The last pair uses `overheadAspectRatio`. */
export const outdoorYardPhotoIds = [
  "front-yard-spaces",
  "shop-front-building",
  "shop-overhead-outside",
  "outdoor-overhead-door",
] as const satisfies readonly PhotoId[];
