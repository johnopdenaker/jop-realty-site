import { ACCESS } from "@/lib/site";

export function AccessPoints() {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {ACCESS.map((item, index) => (
        <li key={item.name} className="grid gap-2 py-6 sm:grid-cols-[9rem_1fr] sm:gap-8 sm:py-7">
          <p className="font-display text-sm font-semibold tracking-[0.14em] text-blue">
            {String(index + 1).padStart(2, "0")}
          </p>
          <div>
            <h3 className="font-display text-xl font-semibold tracking-[-0.03em] text-ink">
              {item.name}
            </h3>
            <p className="mt-2 max-w-2xl text-[15px] leading-7 text-muted">{item.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
