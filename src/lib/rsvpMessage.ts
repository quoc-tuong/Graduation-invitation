import { eventDetails } from "../data/event";

export type RsvpAttending = "yes" | "maybe" | "no";

export const attendingLabels: Record<RsvpAttending, string> = {
  yes: "Mình sẽ đến",
  maybe: "Chưa chắc",
  no: "Tiếc quá, bận rồi",
};

export type RsvpInput = {
  name: string;
  attending: RsvpAttending;
  slot: string;
  message: string;
};

export function buildRsvpMessage({ name, attending, slot, message }: RsvpInput): string {
  const lines = [
    `Lời hẹn từ ${name} — ${eventDetails.degree} ${eventDetails.graduateName}`,
    `Ngày: ${eventDetails.dateLabel} · ${eventDetails.timeLabel}`,
    `Trạng thái: ${attendingLabels[attending]}`,
  ];
  if (attending === "yes" && slot) lines.push(`Khung giờ dự kiến ghé: ${slot}`);
  if (message.trim()) lines.push(`Lời nhắn: ${message.trim()}`);
  return lines.join("\n");
}

export function buildMailtoUrl(input: RsvpInput): string {
  const subject = `Lời hẹn tốt nghiệp — ${input.name}`;
  const body = buildRsvpMessage(input);
  return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
