import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt =
  "Outdoor storage in Chester, PA at 409 Wilson Street — JOP Realty, LLC. The yard is a ~23,000 sq ft outdoor yard (photo-based estimate; not surveyed).";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage(
    ["Outdoor storage", "in Chester, PA"],
    "409 Wilson Street, Chester, PA 19013",
  );
}
