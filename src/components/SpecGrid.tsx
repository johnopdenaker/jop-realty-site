import { SECURITY_LOT, SECURITY_SYSTEM, TRAILER_ACCESS, YARD_PHRASE } from "@/lib/site";

const buildingSpecs = [
  {
    title: "6,000 sq ft building",
    body: "A single commercial and industrial building for warehouse, shop, and flex use.",
  },
  {
    title: "20-ft ceiling height",
    body: "20 ft ceilings in a single-story industrial building.",
  },
  {
    title: "4 overhead doors",
    body: "Each door is 20 ft wide × 14 ft high: 3 on the front and 1 on the side.",
  },
  {
    title: "2 pedestrian doors",
    body: "Personnel access in addition to the overhead doors.",
  },
];

export function SpecGrid({ yardFirst = false }: { yardFirst?: boolean }) {
  const security = (
    <li className="border border-line bg-white p-6 sm:col-span-2 sm:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
        Security and access
      </p>
      <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-[1.75rem]">
        24/7 security and trailer access
      </h3>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 sm:gap-8">
        <p className="text-[15px] leading-7 text-muted">{SECURITY_SYSTEM}</p>
        <p className="text-[15px] leading-7 text-muted">
          {SECURITY_LOT} {TRAILER_ACCESS}
        </p>
      </div>
    </li>
  );

  const yard = (
    <li className="border border-line bg-white p-6 sm:col-span-2 sm:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
        Outdoor yard
      </p>
      <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-[1.75rem]">
        {YARD_PHRASE}
      </h3>
      <p className="mt-3 max-w-2xl text-[15px] leading-7 text-muted">
        The yard includes parking and maneuvering area on the same property as the building.
        Not every part of it is necessarily available. Ask what is open.
      </p>
    </li>
  );

  const building = buildingSpecs.map((spec) => (
    <li key={spec.title} className="border border-line bg-white p-6 sm:p-7">
      <h3 className="font-display text-xl font-semibold tracking-[-0.03em] text-ink">
        {spec.title}
      </h3>
      <p className="mt-3 text-[15px] leading-7 text-muted">{spec.body}</p>
    </li>
  ));

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {yardFirst ? security : null}
      {yardFirst ? yard : null}
      {building}
      {yardFirst ? null : security}
      {yardFirst ? null : yard}
    </ul>
  );
}
