# Graduation Invitation

Web thiệp mời tốt nghiệp frontend-only, xây dựng bằng React + Vite + TypeScript + Tailwind CSS. Trang chính có hiệu ứng mở phong bì để lộ lá thư và các khu vực thông tin/sự kiện/RSVP; trang thiệp cá nhân hóa hiển thị tên khách lên nền thiệp Canva, hỗ trợ tải PNG và sao chép/chia sẻ liên kết.

## Tính năng chính

- **Trang mở thư (`/`)**: hero phong bì, animation mở thư, sau khi mở sẽ hiện các section Lá thư, Ngày hẹn, Lời nhắn/RSVP, Lời chúc cuối.
- **Lá thư & kỷ niệm**: nội dung lời nhắn, chữ ký, danh sách ảnh kỷ niệm dạng polaroid (hiển thị khi có dữ liệu trong `src/data/event.ts`).
- **Ngày đặc biệt**: đếm ngược realtime tới thời gian sự kiện, nút thêm Google Calendar, timeline các mốc, thông tin địa điểm + bản đồ nhúng + chỉ đường/gọi.
- **RSVP frontend-only**: form gửi lời hẹn qua `mailto:` và tự sao chép nội dung RSVP vào clipboard; không có backend.
- **Thiệp cá nhân hóa (`/invitation?name=...`)**: lấy tên từ query param, overlay tên lên ảnh nền Canva, tải thiệp PNG bằng Canvas 2D, sao chép/chia sẻ link.
- **UI/UX**: mobile-first, hỗ trợ `prefers-reduced-motion`, dùng shadcn/ui + Radix + Sonner toast.

## Công nghệ

- React 18
- Vite 6
- TypeScript
- Tailwind CSS v4
- React Router DOM
- Framer Motion
- shadcn/ui, Radix UI, Sonner
- Lucide React

## Cấu trúc thư mục

```text
.
├── docs/
│   └── baseline/                     # Baseline docs pack (introduction/roadmap/hallucination/sourcecode)
├── public/
│   └── images/
│       └── invitation-bg.png         # Ảnh nền thiệp Canva
├── src/
│   ├── components/                   # UI sections/components
│   │   ├── Envelope.tsx              # Hiệu ứng mở phong bì/lá thư
│   │   ├── LetterSection.tsx
│   │   ├── DaySection.tsx
│   │   ├── RsvpSection.tsx
│   │   ├── InvitationCard.tsx
│   │   └── ui/                       # shadcn/ui primitives
│   ├── data/
│   │   ├── event.ts                  # Dữ liệu sự kiện, socials, memories, timeline
│   │   └── nameStyle.ts              # Toạ độ/style overlay tên trên thiệp
│   ├── lib/                          # Helpers: countdown, calendar, RSVP, download, share...
│   ├── pages/
│   │   ├── LetterPage.tsx            # Trang /
│   │   └── InvitationPage.tsx        # Trang /invitation?name=...
│   ├── App.tsx                       # Routes
│   ├── main.tsx                      # Entry
│   └── index.css                     # Theme/tokens/styles
├── package.json
└── vite.config.ts
```

## Chạy dự án

Yêu cầu: Node.js 18+ (khuyến nghị Node 20+).

```bash
npm install
npm run dev
```

Build production:

```bash
npm run build
npm run preview
```

## Tùy chỉnh nội dung

Chỉnh dữ liệu chính tại `src/data/event.ts`:

- Tên người tốt nghiệp, ngày/giờ, địa điểm, số điện thoại.
- `socials`: link Zalo/Facebook/Instagram thật.
- `memories`: thêm `{ src, caption }` để hiển thị ảnh kỷ niệm (ảnh đặt trong `public/images/` hoặc đường dẫn tĩnh phù hợp).
- `timeline`: các mốc thời gian trong ngày.

Chỉnh thiệp cá nhân hóa tại `src/data/nameStyle.ts`:

- `imageSrc`: ảnh nền thiệp.
- Toạ độ/kích thước/font/màu cho overlay tên.
- Nếu thay ảnh nền Canva, cần canh lại toạ độ để tên trên HTML overlay và PNG tải xuống khớp nhau.

## Ghi chú kỹ thuật

- **Envelope animation**: các phần tử chuyển động dùng một cơ chế transform inline + layering phẳng để tránh lỗi lệch/che khi mở thư.
- **RSVP**: không có backend; form tạo mailto và copy nội dung để người dùng gửi thủ công.
- **Invitation download**: dùng Canvas 2D vẽ tên lên ảnh PNG; cần chờ font load để kết quả đúng font.
- **Kiểm tra hiện tại**: `npm run build` pass. Chưa có test tự động; nên QA thủ công trên desktop/mobile cho mở thư, scroll, RSVP, download/share.

## Baseline docs

Tài liệu vận hành nội bộ nằm trong `docs/baseline/`:

- `graduation-invitation.introduction.md` - scope, current truth, target, constraints.
- `graduation-invitation.roadmap.md` - phases, status, evidence, next action.
- `graduation-invitation.hallucination.md` - decisions/open questions.
- `graduation-invitation.sourcecode.md` - cấu trúc code, data flow, verification notes.

## License

Private project.
