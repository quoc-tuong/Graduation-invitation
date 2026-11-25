import { ArrowUp, Facebook, Instagram, MessageCircle, Phone } from "lucide-react";
import { eventDetails } from "../data/event";
import { ScrollReveal } from "./ScrollReveal";

export function ClosingSection() {
  return (
    <footer id="hen-gap" className="relative overflow-hidden border-t border-linen bg-paper px-4 py-14 sm:px-6 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-clay/20 to-transparent"
      />
      <ScrollReveal>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-clay">
            Thư mời tốt nghiệp · {eventDetails.yearLabel}
          </p>
          <h2 className="mt-4 font-display text-3xl leading-tight text-cocoa text-balance sm:text-5xl">
            Hẹn gặp bạn trong ngày tốt nghiệp.
          </h2>
          <p className="mt-4 text-base text-cocoa-soft sm:text-lg">
            {eventDetails.graduateName}
            <span className="mx-2 text-linen">|</span>
            {eventDetails.dateShort}
            <span className="mx-2 text-linen">|</span>
            {eventDetails.venue}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={eventDetails.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-clay px-5 text-sm font-semibold text-amber-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-clay-deep focus-visible:outline-offset-2"
            >
              <Phone className="size-4" aria-hidden="true" />
              Gọi {eventDetails.graduateShort}
            </a>
            <a
              href={eventDetails.socials.zalo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-clay/20 bg-cream px-4 text-sm font-medium text-clay hover:border-clay/40 hover:bg-sand focus-visible:outline-offset-2"
              aria-label="Nhắn qua Zalo"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Zalo</span>
            </a>
            <a
              href={eventDetails.socials.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-clay/20 bg-cream px-4 text-sm font-medium text-clay hover:border-clay/40 hover:bg-sand focus-visible:outline-offset-2"
              aria-label="Facebook"
            >
              <Facebook className="size-4" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Facebook</span>
            </a>
            <a
              href={eventDetails.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-clay/20 bg-cream px-4 text-sm font-medium text-clay hover:border-clay/40 hover:bg-sand focus-visible:outline-offset-2"
              aria-label="Instagram"
            >
              <Instagram className="size-4" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Instagram</span>
            </a>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-linen pt-6 text-xs text-cocoa-soft sm:flex-row">
            <p className="flex items-center gap-2">
              <span aria-hidden="true">©</span>
              <span>{eventDetails.yearLabel} · Bức thư dành cho bạn</span>
            </p>
            <a
              href="#top"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-linen bg-cream px-5 py-2 text-xs font-semibold text-cocoa-soft transition-colors hover:border-clay/30 hover:text-clay focus-visible:outline-offset-2"
            >
              Về đầu thư
              <ArrowUp className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </ScrollReveal>
    </footer>
  );
}
