import { useEffect, useState } from "react";
import { getCountdown, pad2 } from "../lib/countdown";
import { eventDetails } from "../data/event";

export function CountdownCard() {
  const [tick, setTick] = useState(() => getCountdown(eventDetails.dateIso));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTick(getCountdown(eventDetails.dateIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const items = [
    { value: tick.days, label: "ngày" },
    { value: tick.hours, label: "giờ" },
    { value: tick.minutes, label: "phút" },
    { value: tick.seconds, label: "giây" },
  ];

  return (
    <div className="rounded-[var(--radius-card)] border border-linen bg-paper/90 p-5 shadow-card backdrop-blur-sm sm:p-6">
      <p className="text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-cocoa-soft">
        {tick.done ? "Một ngày thật đáng nhớ. Cảm ơn bạn!" : "Đếm từ hôm nay đến ngày gặp bạn"}
      </p>
      <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-3" role="timer" aria-live="polite">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-linen bg-cream/70 px-2 py-3 text-center"
          >
            <span className="block font-display text-2xl tabular-nums text-clay-deep sm:text-3xl">
              {pad2(item.value)}
            </span>
            <span className="mt-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-cocoa-soft">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
