import Image from "next/image";
import type { PropertyPhoto as Photo } from "@/lib/photos";

const sizesByLayout = {
  hero: "(min-width: 1024px) 480px, 100vw",
  feature: "(min-width: 1024px) 520px, 100vw",
  grid: "(min-width: 1024px) 340px, (min-width: 640px) 46vw, 100vw",
  half: "(min-width: 768px) 50vw, 100vw",
} as const;

export function PropertyPhoto({
  photo,
  priority = false,
  layout = "feature",
  showLabel = false,
}: {
  photo: Photo;
  priority?: boolean;
  layout?: keyof typeof sizesByLayout;
  showLabel?: boolean;
}) {
  return (
    <figure className="m-0">
      <div
        className="relative w-full overflow-hidden border border-line bg-mist"
        style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizesByLayout[layout]}
          priority={priority}
          className="object-cover"
        />
      </div>
      <figcaption className="mt-3 flex flex-col gap-1 text-sm leading-6 text-muted sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <span>{photo.caption}</span>
        {showLabel ? (
          <span className="shrink-0 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
            {photo.label}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}

export function PhotoGrid({
  photos,
  layout = "grid",
  columns = 3,
}: {
  photos: Photo[];
  layout?: keyof typeof sizesByLayout;
  columns?: 2 | 3;
}) {
  const columnClass = columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <ul className={`grid items-start gap-x-6 gap-y-10 ${columnClass}`}>
      {photos.map((item) => (
        <li key={item.id}>
          <PropertyPhoto photo={item} layout={layout} />
        </li>
      ))}
    </ul>
  );
}
