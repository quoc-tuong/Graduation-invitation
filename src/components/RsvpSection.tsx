import { eventDetails } from "../data/event";
import { ScrollReveal } from "./ScrollReveal";
import { SectionHeading } from "./SectionHeading";
import { ContactCards } from "./ContactCards";
import { RsvpForm } from "./RsvpForm";

export function RsvpSection() {
  return (
    <section id="loi-nhan" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionHeading
            index="03"
            label="Lời nhắn của bạn"
            title="Mình có hẹn nhé?"
            description={`Cho ${eventDetails.graduateShort} biết bạn có thể ghé chung vui. ${eventDetails.graduateShort} rất mong được gặp bạn hôm đó.`}
          />
        </ScrollReveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <ScrollReveal delay={0.05}>
            <div className="rounded-[var(--radius-card)] border border-linen bg-paper p-5 shadow-card sm:p-7 lg:sticky lg:top-24">
              <ContactCards />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="rounded-[var(--radius-card)] border border-linen bg-paper p-5 shadow-card sm:p-8">
              <RsvpForm />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
