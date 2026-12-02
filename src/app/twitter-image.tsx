import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt =
  "JOP Realty, LLC — commercial industrial space at 409 Wilson Street, Chester, PA 19013.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage(
    ["Commercial industrial space", "in Chester, PA"],
    "409 Wilson Street, Chester, PA 19013",
  );
}
