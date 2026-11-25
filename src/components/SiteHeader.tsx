import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { eventDetails } from "../data/event";

const links = [
  { label: "Lá thư", href: "#la-thu" },
  { label: "Ngày đặc biệt", href: "#ngay-hen" },
  { label: "Hẹn gặp nhé", href: "#loi-nhan" },
];

export function SiteHeader({ showNav = true }: { showNav?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-300 ${
        scrolled || open
          ? "border-linen bg-cream/90 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="flex min-h-[44px] items-center gap-3 rounded-full pr-2 focus-visible:outline-offset-4"
          aria-label={`Thư mời tốt nghiệp — ${eventDetails.graduateName}`}
        >
          <span
            aria-hidden="true"
            className="flex size-10 items-center justify-center rounded-[4px] border border-clay/40 bg-paper font-display text-xl text-clay-deep"
          >
            {eventDetails.graduateSeal}
          </span>
          <span className="leading-tight">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-cocoa">
              Thư mời tốt nghiệp
            </span>
            <span className="block text-[10px] font-medium text-cocoa-soft">
              {eventDetails.graduateName}
            </span>
          </span>
        </a>

        <p className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-cocoa-soft lg:block">
          {eventDetails.dateShort} — {eventDetails.venue}
        </p>

        {showNav ? (
          <nav aria-label="Điều hướng chính" className="hidden md:block">
            <ul className="flex items-center gap-7">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center text-xs font-semibold uppercase tracking-[0.16em] text-cocoa-soft transition-colors hover:text-clay"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : (
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.18em] text-cocoa-soft/70 md:block">
            {eventDetails.dateShort}
          </span>
        )}

        {showNav ? (
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-cocoa md:hidden"
            aria-label={open ? "Đóng menu" : "Mở menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        ) : (
          <span className="w-11 md:hidden" aria-hidden="true" />
        )}
      </div>

      {showNav && open ? (
        <div id="mobile-nav" className="border-t border-linen bg-cream md:hidden">
          <ul className="mx-auto w-full max-w-6xl px-5 py-3">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[48px] items-center border-b border-linen text-sm font-semibold text-cocoa last:border-b-0"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="py-3 text-xs text-cocoa-soft">
              {eventDetails.dateShort} — {eventDetails.venue}
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
