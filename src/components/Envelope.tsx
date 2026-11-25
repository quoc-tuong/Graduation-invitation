import { eventDetails } from "../data/event";

type EnvelopeProps = {
  open: boolean;
  onOpen: () => void;
  reducedMotion: boolean;
};

export function Envelope({ open, onOpen, reducedMotion }: EnvelopeProps) {
  const letterY = open ? "-88%" : "8%";

  return (
    <div className="[perspective:1400px]">
      <div className="relative h-[280px] w-[420px] max-w-full transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform: open ? "rotateX(6deg) translateY(-6px)" : "rotateX(0deg)",
        }}
      >
        {/* Layer z=0 — thân phong bì */}
        <div className="absolute inset-0 z-0 rounded-[4px] bg-[#8a5a3a] shadow-[0_40px_80px_-30px_rgba(67,20,7,0.6)]" />

        {/* Layer z=1 — border trang trí */}
        <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden rounded-[4px]">
          <div className="absolute left-1/2 top-0 h-full w-[92%] -translate-x-1/2 border-x border-white/10" />
        </div>

        {/* Layer z=3 (đóng) / z=9 (mở) — lá thư trượt ra, nổi trên toàn bộ panels khi mở */}
        <div
          id="envelope-letter"
          className="absolute left-1/2 top-[10%] z-[3] w-[84%] rounded-[3px] border border-linen bg-paper px-6 py-5 text-center shadow-card transition-[transform,opacity] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: `translate(-50%, ${letterY})`,
            opacity: open ? 1 : 0.001,
            zIndex: open ? 9 : 3,
            transitionDuration: reducedMotion ? "0ms" : "1100ms",
          }}
          aria-hidden={!open}
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-clay">
            Thư mời tốt nghiệp
          </p>
          <p className="mt-2 font-display text-2xl leading-snug text-cocoa">
            Mừng ngày tốt nghiệp.
          </p>
          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-cocoa-soft">
            từ {eventDetails.graduateName}
          </p>
          <div className="mx-auto mt-3 h-px w-24 bg-linen" />
          <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.2em] text-cocoa-soft">
            {eventDetails.dateShort}
          </p>
        </div>

        {/* Layer z=4 — các mặt trước phong bì */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 z-[4] h-[62%] rounded-b-[4px] bg-[#a9714b]"
          style={{ clipPath: "polygon(0 0, 50% 48%, 100% 0, 100% 100%, 0 100%)" }}
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 top-0 z-[4] w-[55%] bg-[#96613f]"
          style={{ clipPath: "polygon(0 0, 100% 55%, 0 100%)" }}
        />
        <div
          className="pointer-events-none absolute bottom-0 right-0 top-0 z-[4] w-[55%] bg-[#96613f]"
          style={{ clipPath: "polygon(100% 0, 0 55%, 100% 100%)" }}
        />

        {/* Layer z=5 — nắp phong bì (gập ngược lên khi mở) */}
        <div
          className="absolute left-0 right-0 top-0 z-[5] h-[58%] rounded-t-[4px] bg-gradient-to-b from-[#caa478] to-[#a9714b] transition-transform duration-[900ms] ease-[cubic-bezier(0.55,0.06,0.35,1)]"
          style={{
            clipPath: "polygon(0 0, 100% 0, 50% 88%)",
            transformOrigin: "50% 0%",
            transform: open ? "rotateX(172deg)" : "rotateX(0deg)",
            transitionDuration: reducedMotion ? "0ms" : "900ms",
          }}
        />

        {/* Layer z=6 — chữ in trên thân phong bì */}
        <div className="pointer-events-none absolute bottom-4 left-1/2 z-[6] w-[78%] -translate-x-1/2 text-center text-[#f7e9d2]">
          <p className="text-[9px] font-medium uppercase tracking-[0.36em] opacity-90">
            Kính gửi
          </p>
          <p className="mt-1 font-display text-lg leading-tight">Một bất ngờ dành cho bạn</p>
          <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.28em] opacity-90">
            {eventDetails.graduateName}
          </p>
        </div>

        {/* Layer z=10 — nút seal */}
        <button
          type="button"
          onClick={onOpen}
          aria-label={open ? "Lá thư đã mở" : "Mở phong bì"}
          aria-expanded={open}
          aria-controls="envelope-letter"
          className="absolute left-1/2 top-[46%] z-10 flex size-16 items-center justify-center rounded-full border border-[#5b1f0f]/40 bg-[radial-gradient(circle_at_35%_30%,#7c2d12,#431407)] text-amber-soft shadow-[0_10px_24px_-8px_rgba(67,20,7,0.9),inset_0_1px_2px_rgba(255,255,255,0.35)] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay transition-[transform,opacity,filter] duration-500"
          style={{
            transitionDuration: reducedMotion ? "0ms" : "500ms",
            transform: open
              ? "translate(-50%, -50%) scale(0.6) rotate(-14deg)"
              : "translate(-50%, -50%) scale(1) rotate(0deg)",
            opacity: open ? 0 : 1,
            pointerEvents: open ? "none" : "auto",
          }}
        >
          <span className="pointer-events-none font-display text-2xl leading-none">
            {eventDetails.graduateSeal}
          </span>
        </button>

        {/* Layer z=6 — tem/stamp */}
        <div
          className="pointer-events-none absolute right-3 top-3 z-[2] rounded-[3px] border border-amber-soft/40 bg-black/10 px-2 py-1 text-center text-amber-soft/90 transition-opacity duration-500"
          style={{ opacity: open ? 0 : 1 }}
          aria-hidden="true"
        >
          <p className="text-[8px] font-semibold uppercase leading-tight tracking-[0.14em]">
            Thư mời
          </p>
          <p className="text-[8px] font-semibold tracking-[0.14em]">{eventDetails.dateShort}</p>
        </div>
      </div>
    </div>
  );
}
