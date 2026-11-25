import { MapPin, Navigation, Phone } from "lucide-react";
import { eventDetails } from "../data/event";
import { buildMapsEmbedUrl, buildMapsUrl } from "../lib/googleCalendar";
import { Button } from "@/components/ui/button";

export function VenueCard() {
  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] border border-linen bg-paper shadow-card">
      <div className="grid gap-0 lg:grid-cols-[1fr_1.15fr]">
        <div className="p-5 sm:p-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-clay">Địa điểm</p>
          <h3 className="mt-3 font-display text-2xl leading-tight text-cocoa sm:text-3xl">
            {eventDetails.venue}
          </h3>
          <div className="mt-4 flex items-start gap-3 text-sm leading-relaxed text-cocoa-soft sm:text-base">
            <MapPin className="mt-0.5 size-5 shrink-0 text-clay" aria-hidden="true" />
            <p>{eventDetails.venueDetail}</p>
          </div>
          <p className="mt-4 rounded-2xl bg-sand/70 px-4 py-3 text-sm text-cocoa-soft">
            Khu vực gặp mặt và chụp ảnh sẽ được {eventDetails.graduateShort} xác nhận thêm khi gần ngày.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button
              asChild
              className="h-11 min-h-[44px] gap-2 rounded-full bg-clay px-5 text-amber-soft hover:bg-clay-deep"
            >
              <a href={buildMapsUrl()} target="_blank" rel="noreferrer">
                <Navigation className="size-4" aria-hidden="true" />
                Mở chỉ đường
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 min-h-[44px] gap-2 rounded-full border-clay/25 bg-paper px-5 text-clay hover:bg-sand"
            >
              <a href={eventDetails.phoneHref}>
                <Phone className="size-4" aria-hidden="true" />
                Gọi {eventDetails.graduateShort}
              </a>
            </Button>
          </div>
        </div>
        <div className="min-h-[280px] border-t border-linen bg-sand/40 lg:min-h-[320px] lg:border-l lg:border-t-0">
          <iframe
            title={`Bản đồ ${eventDetails.venue}`}
            src={buildMapsEmbedUrl()}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            width={600}
            height={400}
            className="h-full min-h-[280px] w-full border-0 grayscale-[0.15] sepia-[0.1]"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
