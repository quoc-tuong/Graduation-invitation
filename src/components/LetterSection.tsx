import { eventDetails } from "../data/event";
import { ScrollReveal } from "./ScrollReveal";
import { SectionHeading } from "./SectionHeading";

function Polaroid({ src, caption, tilt }: { src: string; caption: string; tilt: string }) {
  return (
    <figure
      className={`group relative w-full max-w-[260px] rounded-[6px] border border-linen bg-white p-2.5 pb-4 shadow-card transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 ${tilt}`}
    >
      <div className="aspect-[4/5] overflow-hidden rounded-[3px] bg-sand">
        <img
          src={src}
          alt={caption}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <figcaption className="mt-3 text-center font-display text-base text-cocoa">{caption}</figcaption>
    </figure>
  );
}

function PolaroidSlot({ index }: { index: number }) {
  return (
    <div
      className={`flex aspect-[4/5.6] w-full max-w-[260px] flex-col items-center justify-center rounded-[6px] border-2 border-dashed border-clay/20 bg-paper/60 p-4 text-center ${
        index % 2 === 0 ? "-rotate-2" : "rotate-2"
      }`}
      aria-label="Chỗ trống cho ảnh kỷ niệm"
    >
      <span className="font-display text-lg text-clay/50">Kỷ niệm {index + 1}</span>
      <span className="mt-2 text-xs leading-relaxed text-cocoa-soft/70">
        Thêm ảnh vào <code className="rounded bg-sand px-1 py-0.5">eventDetails.memories</code>
      </span>
    </div>
  );
}

export function LetterSection() {
  const memories = eventDetails.memories;

  return (
    <section id="la-thu" className="scroll-mt-24 overflow-x-clip px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <SectionHeading
              index="01"
              label="Lá thư"
              title={<>Gửi đến những người mình trân quý.</>}
            />
        </ScrollReveal>

        <ScrollReveal delay={0.05} className="relative mt-10">
          <article className="relative rounded-[8px] border border-linen bg-[#fdfcf8] px-6 py-10 shadow-raised sm:px-14 sm:py-14">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1 rounded-t-[8px] bg-gradient-to-r from-amber-soft via-linen to-amber-soft" />
            <div className="pointer-events-none absolute inset-4 rounded-[6px] border border-linen/70" />

            <div className="absolute -left-10 -top-8 z-10 hidden lg:block">
              {memories[0] ? (
                <Polaroid
                  src={memories[0].src}
                  caption={memories[0].caption}
                  tilt="-rotate-6 hover:-rotate-2"
                />
              ) : (
                <PolaroidSlot index={0} />
              )}
            </div>

            <div className="absolute -bottom-10 -right-10 z-10 hidden lg:block">
              {memories[1] ? (
                <Polaroid
                  src={memories[1].src}
                  caption={memories[1].caption}
                  tilt="rotate-4 hover:rotate-0"
                />
              ) : (
                <PolaroidSlot index={1} />
              )}
            </div>

            <div className="relative z-0 mx-auto max-w-md py-8 text-center sm:py-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-cocoa-soft">
                2026 · Thư mời tốt nghiệp
              </p>
              <h2 className="mt-6 font-display text-3xl leading-snug text-cocoa sm:text-4xl">
                Mừng ngày tốt nghiệp.
              </h2>

              <div className="mt-8 space-y-5 text-left text-sm leading-7 text-cocoa-soft sm:text-base">
                <p>Có những cột mốc sẽ trở nên ý nghĩa hơn khi được chia sẻ cùng những người mình trân quý.</p>
                <p>
                  Sau một hành trình với nhiều trải nghiệm, thử thách và kỷ niệm, mình sắp chính thức khép lại
                  những năm tháng đại học.
                </p>
                <p>
                  Mình muốn gửi đến bạn một lời mời nhỏ, mong rằng bạn có thể dành chút thời gian đến chung vui
                  và cùng mình lưu lại trầm hình trong ngày đặc biệt này.
                </p>
                <p>Cảm ơn bạn vì đã là một phần trong hành trình của mình. Hẹn gặp bạn nhé!</p>
              </div>

              <p className="mt-8 text-xs uppercase tracking-[0.22em] text-cocoa-soft">Hẹn bạn trong ngày tốt nghiệp,</p>
              <p className="mt-2 font-display text-2xl text-clay-deep sm:text-3xl">{eventDetails.graduateName}</p>

              <div className="mt-8 flex items-center justify-between border-t border-linen pt-4 text-[10px] font-medium uppercase tracking-[0.2em] text-cocoa-soft">
                <span>{eventDetails.dateShort}</span>
                <span>FPT University HCMC</span>
              </div>
            </div>
          </article>
        </ScrollReveal>

        <ScrollReveal delay={0.08} className="mt-6 flex justify-center gap-4 sm:hidden">
          {memories[0] ? (
            <Polaroid src={memories[0].src} caption={memories[0].caption} tilt="-rotate-2" />
          ) : (
            <PolaroidSlot index={0} />
          )}
          {memories[1] ? (
            <Polaroid src={memories[1].src} caption={memories[1].caption} tilt="rotate-2" />
          ) : (
            <PolaroidSlot index={1} />
          )}
        </ScrollReveal>

        <ScrollReveal delay={0.12} className="mt-10 flex justify-center">
          <a
            href="#ngay-hen"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-clay/20 bg-paper/80 px-6 py-3 text-sm font-semibold text-clay-deep shadow-card transition-all duration-200 hover:border-clay/40 hover:bg-sand hover:shadow-raised focus-visible:outline-offset-2"
          >
            Khám phá ngày đặc biệt
            <span className="transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true">
              ↓
            </span>
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
