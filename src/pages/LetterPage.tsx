import { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { eventDetails } from "../data/event";
import { SiteHeader } from "../components/SiteHeader";
import { Envelope } from "../components/Envelope";
import { LetterSection } from "../components/LetterSection";
import { DaySection } from "../components/DaySection";
import { RsvpSection } from "../components/RsvpSection";
import { ClosingSection } from "../components/ClosingSection";
import { Toaster } from "@/components/ui/sonner";

export function LetterPage() {
  const [open, setOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const reduce = useReducedMotion();

  function handleOpen() {
    if (open) return;
    setOpen(true);
    window.setTimeout(() => {
      setRevealed(true);
      const el = document.getElementById("la-thu");
      if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }, reduce ? 0 : 900);
  }

  return (
    <div id="top" className="min-h-screen bg-cream text-cocoa">
      <a
        href="#la-thu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-clay focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-amber-soft"
      >
        Bỏ qua đến nội dung thư
      </a>
      <SiteHeader showNav={revealed} />
      <Toaster position="top-center" richColors />

      <main>
        <section
          className="relative overflow-hidden px-4 pb-14 pt-28 sm:px-6 sm:pb-20 sm:pt-32"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_500px_at_15%_10%,rgba(254,243,199,0.9),transparent_60%),radial-gradient(900px_420px_at_85%_20%,rgba(242,230,216,0.9),transparent_55%)]"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-clay">
                Tốt nghiệp · {eventDetails.yearLabel}
              </p>
              <h1 className="mt-5 font-display text-4xl leading-[1.05] text-cocoa text-balance sm:text-5xl lg:text-6xl">
                Một bất ngờ nhỏ,
                <br />
                dành cho bạn.
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-cocoa-soft sm:text-lg">
                {eventDetails.graduateShort} có một lời nhắn muốn gửi bạn.
                <br />
                Chạm vào phong bì để mở nhé.
              </p>

              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleOpen}
                  className="group inline-flex min-h-[48px] items-center gap-3 rounded-full bg-clay px-6 py-3 text-base font-semibold text-amber-soft shadow-card transition-transform duration-200 hover:-translate-y-0.5 hover:bg-clay-deep hover:shadow-raised focus-visible:outline-offset-4 active:translate-y-0"
                >
                  <Mail className="size-5" aria-hidden="true" />
                  <span>{open ? "Thư đã mở" : `Mở lá thư của ${eventDetails.graduateShort}`}</span>
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-110"
                    aria-hidden="true"
                  />
                </button>
                <p className="text-sm text-cocoa-soft">Một lời hẹn cho ngày thật đặc biệt.</p>
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-linen/80 pt-6 sm:max-w-md">
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cocoa-soft">Ngày hẹn</dt>
                  <dd className="mt-1 font-display text-xl text-clay-deep">{eventDetails.dateShort}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cocoa-soft">Địa điểm</dt>
                  <dd className="mt-1 text-sm font-medium leading-snug text-cocoa">{eventDetails.venue}</dd>
                </div>
              </dl>
            </div>

            <div className="relative flex justify-center lg:justify-end">
              <div
                aria-hidden="true"
                className="absolute -right-10 top-10 size-56 rounded-full bg-amber-soft/60 blur-3xl"
              />
              <div className="relative">
                <Envelope open={open} onOpen={handleOpen} reducedMotion={Boolean(reduce)} />
                <div className="mt-6 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-cocoa-soft/70">
                  <span>Một lời hẹn từ {eventDetails.graduateShort}</span>
                  <span>{eventDetails.dateShort}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <AnimatePresence>
          {revealed ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduce ? 0 : 0.5 }}
            >
              <LetterSection />
              <DaySection />
              <RsvpSection />
              <ClosingSection />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>
    </div>
  );
}
