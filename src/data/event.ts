export const eventDetails = {
  graduateName: "Quốc Tường",
  graduateShort: "Tường",
  graduateSeal: "QT",
  degree: "Lễ tốt nghiệp",

  dateIso: "2026-11-07T14:00:00+07:00",
  endIso: "2026-11-07T16:30:00+07:00",
  dateLabel: "Thứ Bảy, 07.11.2026",
  dateShort: "07.11.2026",
  dayLabel: "07",
  monthLabel: "Tháng 11",
  yearLabel: "2026",
  weekdayLabel: "Thứ Bảy",
  timeLabel: "14:00 – 16:30",

  venue: "Trường đại học FPT TP.HCM",
  venueDetail: "Lô E2a-7, Đường D1, Khu Công nghệ cao, Phường Tăng Nhơn Phú, TP. Thủ Đức, TP.HCM",
  mapsQuery:
    "Trường đại học FPT TP.HCM, Lô E2a-7, Đường D1, Khu Công nghệ cao, Phường Tăng Nhơn Phú",

  phone: "0812131645",
  phoneHref: "tel:+84812131645",

  // TODO(user): điền liên kết thật — hiện đang là placeholder.
  socials: {
    zalo: "https://zalo.me/0812131645",
    facebook: "https://www.facebook.com/quoc.tuong",
    instagram: "https://www.instagram.com/quoc.tuong",
  },

  timeline: [
    { time: "13:00 – 13:50", title: "Check-in & sẵn sàng", detail: "Một chút háo hức trước khi bước vào chương mới.", icon: "clipboard-check" },
    { time: "14:00 – 16:30", title: "Khoảnh khắc nhận bằng", detail: "Lễ trao bằng tốt nghiệp.", icon: "graduation-cap" },
    { time: "16:30 – 18:00", title: "Gặp bạn & chụp thật nhiều ảnh", detail: "Những cái ôm, những nụ cười và kỷ niệm mang về.", icon: "camera" },
  ] as const,

  // TODO(user): thêm ảnh kỷ niệm khi có — mỗi phần tử: { src, caption } từ public/images/.
  memories: [] as ReadonlyArray<{ src: string; caption: string }>,

  quote: "Kết thúc một chương và bắt đầu một chặng mới",
} as const;

export type TimelineIcon = (typeof eventDetails.timeline)[number]["icon"];
