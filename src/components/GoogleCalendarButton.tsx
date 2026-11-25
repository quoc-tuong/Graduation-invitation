import { CalendarPlus } from "lucide-react";
import { buildGoogleCalendarUrl } from "../lib/googleCalendar";
import { Button } from "@/components/ui/button";

export function GoogleCalendarButton() {
  return (
    <Button
      asChild
      variant="outline"
      className="group h-11 min-h-[44px] gap-2 rounded-full border-clay/20 bg-paper px-5 text-sm font-semibold text-clay-deep shadow-card transition-all duration-200 hover:border-clay/40 hover:bg-sand hover:text-clay hover:shadow-raised"
    >
      <a href={buildGoogleCalendarUrl()} target="_blank" rel="noreferrer">
        <CalendarPlus
          className="size-4 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
          aria-hidden="true"
        />
        Thêm vào Google Calendar
      </a>
    </Button>
  );
}
