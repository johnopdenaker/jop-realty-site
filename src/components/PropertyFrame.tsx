import type { ReactNode } from "react";

type Variant = "exterior" | "interior" | "yard";

const frames: Record<
  Variant,
  { caption: string; label: string; alt: string }
> = {
  exterior: {
    label: "Exterior study",
    caption:
      "Photo placeholder for the exterior at 409 Wilson Street. A photograph of the building will replace this drawing.",
    alt: "Architectural line drawing of a front elevation with three overhead doors and a side elevation with one overhead door, placeholder for 409 Wilson Street, Chester, PA.",
  },
  interior: {
    label: "Interior study",
    caption:
      "Photo placeholder for the interior at 409 Wilson Street, showing 20 ft ceilings. A photograph will replace this drawing.",
    alt: "Architectural line drawing of an open industrial interior with 20 ft ceilings, placeholder for 409 Wilson Street, Chester, PA.",
  },
  yard: {
    label: "Yard study",
    caption:
      "Photo placeholder for the outdoor yard at 409 Wilson Street. A photograph of the yard will replace this drawing.",
    alt: "Architectural site-plan drawing of a building and outdoor yard, placeholder for 409 Wilson Street, Chester, PA.",
  },
};

export function PropertyFrame({ variant }: { variant: Variant }) {
  const frame = frames[variant];

  return (
    <figure className="m-0">
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-line bg-mist">
        <svg
          viewBox="0 0 800 600"
          role="img"
          aria-label={frame.alt}
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <title>{frame.alt}</title>
          {variant === "exterior" ? <ExteriorDrawing /> : null}
          {variant === "interior" ? <InteriorDrawing /> : null}
          {variant === "yard" ? <YardDrawing /> : null}
        </svg>
      </div>
      <figcaption className="mt-3 flex flex-col gap-1 text-sm leading-6 text-muted sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <span>{frame.caption}</span>
        <span className="shrink-0 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
          {frame.label}
        </span>
      </figcaption>
    </figure>
  );
}

function Sheet({ children }: { children: ReactNode }) {
  return (
    <>
      <rect width="800" height="600" fill="#f4f7fb" />
      <rect x="36" y="32" width="728" height="536" fill="#ffffff" stroke="#e3e8ef" />
      {children}
      <text
        x="56"
        y="532"
        fill="#4a5d72"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontSize="13"
      >
        409 Wilson Street, Chester, PA 19013
      </text>
      <text
        x="560"
        y="532"
        fill="#1f4e89"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontSize="13"
      >
        Photo placeholder
      </text>
    </>
  );
}

function ExteriorDrawing() {
  return (
    <Sheet>
      <text
        x="56"
        y="78"
        fill="#1f4e89"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontSize="13"
        letterSpacing="1.5"
      >
        FRONT ELEVATION
      </text>
      <rect x="72" y="150" width="420" height="230" fill="#f8fafc" stroke="#1f4e89" strokeWidth="2" />
      <rect x="72" y="150" width="420" height="18" fill="#e7eef6" stroke="#1f4e89" strokeWidth="2" />
      <rect x="104" y="214" width="92" height="166" fill="#e8eef5" stroke="#1f4e89" strokeWidth="1.5" />
      <rect x="214" y="214" width="92" height="166" fill="#e8eef5" stroke="#1f4e89" strokeWidth="1.5" />
      <rect x="324" y="214" width="92" height="166" fill="#e8eef5" stroke="#1f4e89" strokeWidth="1.5" />
      <path d="M104 250 H196 M104 286 H196 M104 322 H196" stroke="#1f4e89" strokeWidth="1" />
      <path d="M214 250 H306 M214 286 H306 M214 322 H306" stroke="#1f4e89" strokeWidth="1" />
      <path d="M324 250 H416 M324 286 H416 M324 322 H416" stroke="#1f4e89" strokeWidth="1" />
      <rect x="438" y="292" width="34" height="88" fill="#f4f7fb" stroke="#1f4e89" strokeWidth="1.5" />
      <text x="72" y="412" fill="#4a5d72" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="13">
        3 overhead doors on the front, plus a pedestrian door
      </text>

      <text
        x="530"
        y="78"
        fill="#1f4e89"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontSize="13"
        letterSpacing="1.5"
      >
        SIDE
      </text>
      <rect x="530" y="210" width="180" height="170" fill="#f8fafc" stroke="#1f4e89" strokeWidth="2" />
      <rect x="530" y="210" width="180" height="16" fill="#e7eef6" stroke="#1f4e89" strokeWidth="2" />
      <rect x="568" y="262" width="78" height="118" fill="#e8eef5" stroke="#1f4e89" strokeWidth="1.5" />
      <path d="M568 292 H646 M568 322 H646 M568 352 H646" stroke="#1f4e89" strokeWidth="1" />
      <text x="530" y="412" fill="#4a5d72" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="13">
        1 overhead door on the side
      </text>
    </Sheet>
  );
}

function InteriorDrawing() {
  return (
    <Sheet>
      <text
        x="56"
        y="78"
        fill="#1f4e89"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontSize="13"
        letterSpacing="1.5"
      >
        INTERIOR · 20 FT CEILINGS
      </text>
      <polygon points="110,150 300,110 500,110 690,150" fill="#f7f9fc" stroke="#1f4e89" strokeWidth="1.5" />
      <polygon points="110,150 300,110 300,390 110,450" fill="#eef3f8" stroke="#1f4e89" strokeWidth="1.5" />
      <polygon points="690,150 500,110 500,390 690,450" fill="#e7eef5" stroke="#1f4e89" strokeWidth="1.5" />
      <polygon points="300,110 500,110 500,390 300,390" fill="#ffffff" stroke="#1f4e89" strokeWidth="1.5" />
      <polygon points="110,450 300,390 500,390 690,450" fill="#e6edf4" stroke="#1f4e89" strokeWidth="1.5" />
      <rect x="360" y="200" width="80" height="190" fill="#e8eef5" stroke="#1f4e89" strokeWidth="1.5" />
      <path d="M360 240 H440 M360 280 H440 M360 320 H440" stroke="#1f4e89" strokeWidth="1" />
      <path d="M160 190 L300 160 M160 250 L300 230 M160 320 L300 310" stroke="#d5deea" strokeWidth="1" />
      <path d="M640 190 L500 160 M640 250 L500 230 M640 320 L500 310" stroke="#d5deea" strokeWidth="1" />
      <text x="56" y="500" fill="#4a5d72" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="14">
        Open industrial interior with a 20-ft ceiling height
      </text>
    </Sheet>
  );
}

function YardDrawing() {
  return (
    <Sheet>
      <text
        x="56"
        y="78"
        fill="#1f4e89"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontSize="13"
        letterSpacing="1.5"
      >
        SITE DIAGRAM
      </text>
      <rect x="90" y="120" width="620" height="360" fill="#f4f7fb" stroke="#1f4e89" strokeWidth="1.5" />
      <rect x="150" y="180" width="230" height="150" fill="#ffffff" stroke="#1f4e89" strokeWidth="2" />
      <rect x="176" y="230" width="46" height="100" fill="#e8eef5" stroke="#1f4e89" />
      <rect x="236" y="230" width="46" height="100" fill="#e8eef5" stroke="#1f4e89" />
      <rect x="296" y="230" width="46" height="100" fill="#e8eef5" stroke="#1f4e89" />
      <text x="168" y="214" fill="#12263f" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="14">
        6,000 sq ft building
      </text>
      <text x="430" y="250" fill="#1f4e89" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="16">
        Outdoor yard
      </text>
      <text x="430" y="276" fill="#4a5d72" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="13">
        Trucks, trailers, and equipment
      </text>
      <path d="M120 430 H680" stroke="#d5deea" strokeWidth="1" />
      <text x="90" y="510" fill="#4a5d72" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="14">
        Diagram only. Not a survey.
      </text>
    </Sheet>
  );
}
