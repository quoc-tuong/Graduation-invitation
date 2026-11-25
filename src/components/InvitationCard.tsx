import { useEffect, useState } from "react";
import { nameStyle } from "../data/nameStyle";
import { fitGuestNameSize } from "../lib/fitText";

export function InvitationCard({ guestName }: { guestName: string }) {
  const [fontSize, setFontSize] = useState<number>(nameStyle.maxFontSize);
  const [fontReady, setFontReady] = useState(false);

  useEffect(() => {
    let alive = true;
    const font = `${nameStyle.fontWeight} ${nameStyle.maxFontSize}px ${nameStyle.fontFamily}`;
    document.fonts.load(font, guestName || "Ag").then(() => {
      if (alive) setFontReady(true);
    });
    return () => {
      alive = false;
    };
  }, [guestName]);

  useEffect(() => {
    setFontSize(fitGuestNameSize(guestName));
  }, [guestName, fontReady]);

  return (
    <div className="relative mx-auto w-full max-w-[420px] overflow-hidden rounded-[var(--radius-card)] shadow-raised ring-1 ring-black/5">
      <img
        src={nameStyle.imageSrc}
        alt="Thiệp mời tốt nghiệp"
        width={nameStyle.naturalWidth}
        height={nameStyle.naturalHeight}
        className="block h-auto w-full"
        draggable={false}
      />
      <svg
        viewBox={`0 0 ${nameStyle.naturalWidth} ${nameStyle.naturalHeight}`}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <text
          x={nameStyle.blankLeft}
          y={nameStyle.baselineY}
          fontFamily={nameStyle.fontFamily}
          fontWeight={nameStyle.fontWeight}
          fontSize={fontSize}
          fill={nameStyle.color}
        >
          {guestName}
        </text>
      </svg>
      <span className="sr-only">Khách mời: {guestName}</span>
    </div>
  );
}
