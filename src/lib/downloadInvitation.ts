import { nameStyle } from "../data/nameStyle";
import { fitGuestNameSize } from "./fitText";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Không tải được ảnh thiệp mời."));
    img.src = src;
  });
}

export async function downloadInvitation(name: string): Promise<void> {
  const img = await loadImage(nameStyle.imageSrc);
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Trình duyệt không hỗ trợ Canvas.");

  ctx.drawImage(img, 0, 0);

  await document.fonts.load(
    `${nameStyle.fontWeight} ${nameStyle.maxFontSize}px ${nameStyle.fontFamily}`,
    name,
  );
  const size = fitGuestNameSize(name);
  const font = `${nameStyle.fontWeight} ${size}px ${nameStyle.fontFamily}`;
  await document.fonts.load(font, name);

  ctx.font = font;
  ctx.fillStyle = nameStyle.color;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(name, nameStyle.blankLeft, nameStyle.baselineY);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/png"),
  );
  if (!blob) throw new Error("Không xuất được ảnh thiệp mời.");

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "thiep-moi-tot-nghiep.png";
  link.click();
  URL.revokeObjectURL(url);
}
