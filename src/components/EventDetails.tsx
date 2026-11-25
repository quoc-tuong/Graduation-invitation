import { CalendarDays, Clock, MapPin, Phone } from "lucide-react";
import { eventDetails } from "../data/event";

const rows = [
  { icon: CalendarDays, label: "Ngày", value: eventDetails.dateLabel },
  { icon: Clock, label: "Giờ", value: eventDetails.timeLabel },
  { icon: MapPin, label: "Địa điểm", value: `${eventDetails.venue}, TP. Thủ Đức` },
  { icon: Phone, label: "Liên hệ", value: eventDetails.phone },
];

export function EventDetails() {
  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex items-start gap-3 rounded-2xl border border-linen bg-paper/90 px-4 py-3 shadow-card"
        >
          <row.icon className="mt-0.5 size-5 shrink-0 text-clay" aria-hidden="true" />
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-cocoa-soft">
              {row.label}
            </dt>
            <dd className="text-sm font-medium leading-snug text-cocoa">{row.value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
