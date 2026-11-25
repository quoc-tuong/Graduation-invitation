import { ClipboardCheck, Camera, GraduationCap, Clock } from "lucide-react";
import { eventDetails, type TimelineIcon } from "../data/event";

const icons: Record<TimelineIcon, typeof Clock> = {
  "clipboard-check": ClipboardCheck,
  "graduation-cap": GraduationCap,
  camera: Camera,
};

export function EventTimeline() {
  return (
    <ol className="relative space-y-4">
      <div className="absolute bottom-4 left-5 top-4 w-px bg-linen sm:left-6" aria-hidden="true" />
      {eventDetails.timeline.map((item, index) => {
        const Icon = icons[item.icon] ?? Clock;
        return (
          <li
            key={item.time}
            className="relative flex gap-4 rounded-2xl border border-linen bg-paper/80 p-4 shadow-card sm:gap-5 sm:p-5"
          >
            <span
              className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-clay/15 bg-paper text-clay shadow-card ring-4 ring-sand/50 sm:size-12"
              aria-hidden="true"
            >
              <Icon className="size-4 sm:size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-clay">
                {item.time}
              </p>
              <h3 className="mt-1 font-display text-xl leading-snug text-cocoa sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-cocoa-soft sm:text-base">
                {item.detail}
              </p>
              {index === 1 ? (
                <p className="mt-2 inline-flex rounded-full bg-sand px-3 py-1 text-xs font-medium text-clay-deep">
                  Lễ trao bằng tốt nghiệp
                </p>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
