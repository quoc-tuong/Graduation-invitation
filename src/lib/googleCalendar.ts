import { eventDetails } from "../data/event";

function toGoogleCalendarDate(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

export function buildGoogleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${eventDetails.degree} — ${eventDetails.graduateName}`,
    dates: `${toGoogleCalendarDate(eventDetails.dateIso)}/${toGoogleCalendarDate(eventDetails.endIso)}`,
    details: `Hẹn bạn đến chung vui cùng ${eventDetails.graduateName}. SĐT: ${eventDetails.phone}`,
    location: eventDetails.venueDetail,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildMapsUrl(): string {
  return `https://www.google.com/maps/search/${encodeURIComponent(eventDetails.mapsQuery)}`;
}

export function buildMapsEmbedUrl(): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(eventDetails.mapsQuery)}&output=embed`;
}
