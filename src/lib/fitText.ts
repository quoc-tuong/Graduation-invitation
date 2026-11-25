import { nameStyle } from "../data/nameStyle";

const canvas = document.createElement("canvas");

export function fitGuestNameSize(name: string): number {
  const ctx = canvas.getContext("2d");
  if (!ctx) return nameStyle.maxFontSize;
  const maxWidth = nameStyle.rightEdge - nameStyle.blankLeft - 8;
  let size = nameStyle.maxFontSize;
  ctx.font = `${nameStyle.fontWeight} ${size}px ${nameStyle.fontFamily}`;
  while (size > nameStyle.minFontSize && ctx.measureText(name).width > maxWidth) {
    size -= 1;
    ctx.font = `${nameStyle.fontWeight} ${size}px ${nameStyle.fontFamily}`;
  }
  return size;
}
