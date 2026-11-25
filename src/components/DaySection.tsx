import { eventDetails } from "../data/event";
import { ScrollReveal } from "./ScrollReveal";
import { SectionHeading } from "./SectionHeading";
import { CountdownCard } from "./CountdownCard";
import { GoogleCalendarButton } from "./GoogleCalendarButton";
import { EventTimeline } from "./EventTimeline";
import { VenueCard } from "./VenueCard";

export function DaySection() {
  return (
    <section id="ngay-hen" className="scroll-mt-24 bg-sand/35 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionHeading
            index="02"
            label="Ngày hẹn"
            title="Ngày tốt nghiệp."
            description={
              <>
                <span className="font-display text-2xl text-clay-deep sm:text-3xl">{eventDetails.dateShort}</span>
                <span className="mx-2 text-linen">•</span>
                {eventDetails.venue}
              </>
            }
          />
        </ScrollReveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <ScrollReveal delay={0.05} className="space-y-5">
            <div className="rounded-[var(--radius-card)] border border-linen bg-paper p-6 text-center shadow-card sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cocoa-soft">
                {eventDetails.weekdayLabel}
              </p>
              <p className="mt-2 font-display text-6xl leading-none text-clay-deep sm:text-7xl">
                {eventDetails.dayLabel}
              </p>
              <p className="mt-2 font-display text-2xl text-cocoa">
                {eventDetails.monthLabel} {eventDetails.yearLabel}
              </p>
              <p className="mt-3 text-sm font-medium text-cocoa-soft">
                {eventDetails.timeLabel} · {eventDetails.venue}
              </p>
              <div className="mt-5 flex justify-center">
                <GoogleCalendarButton />
              </div>
            </div>
            <CountdownCard />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <EventTimeline />
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.15} className="mt-8">
          <VenueCard />
        </ScrollReveal>
      </div>
    </section>
  );
}
