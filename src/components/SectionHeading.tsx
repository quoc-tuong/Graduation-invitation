import type { ReactNode } from "react";

export function SectionHeading({
  index,
  label,
  title,
  description,
  align = "left",
}: {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-clay">
        <span className="font-display text-base tracking-normal">{index}</span> — {label}
      </p>
      <h2 className="mt-4 font-display text-3xl leading-tight text-cocoa sm:text-4xl lg:text-5xl text-balance">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-cocoa-soft sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
