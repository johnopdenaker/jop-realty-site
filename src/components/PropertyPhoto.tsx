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
  aspectRatio,
}: {
  photo: Photo;
  priority?: boolean;
  layout?: keyof typeof sizesByLayout;
  /** Shared frame for a row. `object-cover` crops overflow so borders line up. */
  aspectRatio?: string;
}) {
  return (
    <figure className="m-0">
      <div
        className="relative w-full overflow-hidden border border-line bg-mist"
        style={{ aspectRatio: aspectRatio ?? `${photo.width} / ${photo.height}` }}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizesByLayout[layout]}
          preload={priority}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="object-cover"
        />
      </div>
    </figure>
  );
}

export function PhotoGrid({
  photos,
  layout = "grid",
  columns = 3,
  aspectRatio,
}: {
  photos: Photo[];
  layout?: keyof typeof sizesByLayout;
  columns?: 2 | 3;
  aspectRatio?: string;
}) {
  const columnClass = columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <ul className={`grid items-start gap-6 ${columnClass}`}>
      {photos.map((item) => (
        <li key={item.id}>
          <PropertyPhoto photo={item} layout={layout} aspectRatio={aspectRatio} />
        </li>
      ))}
    </ul>
  );
}
