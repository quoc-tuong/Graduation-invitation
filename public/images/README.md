# Ảnh thiệp mời

`invitation-bg.png` (960×1280) là ảnh thiệp thật; ứng dụng không sửa file gốc. Tên khách mời được overlay lên vùng trống sau chữ "Bạn" bằng SVG (hiển thị) và Canvas 2D (tải về) cùng một toạ độ, nên kết quả tải về trùng khớp màn hình.

## Vị trí đã hiệu chỉnh trong `src/data/nameStyle.ts`

- `blankLeft` = 410 — điểm bắt đầu vùng trống (sau chữ "Bạn" kết thúc ở x≈398), tên bắt đầu tại đây
- `blankRight` = 573 — mép phải của vạch kẻ; tên dài được tự thu cỡ chữ (`fitGuestNameSize` trong `src/lib/fitText.ts`), không xuống dòng
- `baselineY` = 141 — baseline chữ "Bạn" (y=119–141), tên đặt cùng baseline
- `fontFamily` Arimo Bold (metric-compatible với Arial, có subset vietnamese) — khớp chữ "Bạn" trong ảnh

## Thay ảnh mới

1. Xuất **PNG** từ Canva/Photoshop, cạnh dài từ 1080px trở lên.
2. Lưu đè thành `public/images/invitation-bg.png`.
3. Đo lại vùng trống: chữ "Bạn" (hoặc cụm dẫn đầu) và vạch kẻ; cập nhật `naturalWidth`, `naturalHeight`, `blankLeft`, `blankRight`, `baselineY` trong `src/data/nameStyle.ts`.
4. `InvitationCard.tsx` và `downloadInvitation.ts` tự dùng lại các hằng số — không sửa gì thêm.
5. Kiểm tra bằng cách build và mở `/invitation?name=...`.
