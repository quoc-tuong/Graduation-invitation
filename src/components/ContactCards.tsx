import { Copy, Facebook, Instagram, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";
import { eventDetails } from "../data/event";
import { Button } from "@/components/ui/button";

const cards = [
  {
    key: "phone",
    icon: Phone,
    label: `Gọi ${eventDetails.graduateShort}`,
    value: eventDetails.phone,
    href: eventDetails.phoneHref,
    external: false,
  },
  {
    key: "zalo",
    icon: MessageCircle,
    label: "Zalo",
    value: eventDetails.phone,
    href: eventDetails.socials.zalo,
    external: true,
  },
  {
    key: "facebook",
    icon: Facebook,
    label: "Facebook",
    value: "Trang cá nhân",
    href: eventDetails.socials.facebook,
    external: true,
  },
  {
    key: "instagram",
    icon: Instagram,
    label: "Instagram",
    value: "Ảnh kỷ niệm",
    href: eventDetails.socials.instagram,
    external: true,
  },
] as const;

export function ContactCards() {
  async function copyPhone() {
    try {
      await navigator.clipboard.writeText(eventDetails.phone);
      toast.success("Đã sao chép số điện thoại", { description: eventDetails.phone });
    } catch {
      toast.error("Không sao chép được", { description: "Hãy sao chép thủ công từ nút Gọi." });
    }
  }

  return (
    <div>
      <p className="mb-3 text-sm font-medium text-cocoa-soft">Cần tìm {eventDetails.graduateShort} hôm đó?</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {cards.map((card) => (
          <a
            key={card.key}
            href={card.href}
            target={card.external ? "_blank" : undefined}
            rel={card.external ? "noreferrer" : undefined}
            className="group flex min-h-[44px] flex-col justify-between rounded-2xl border border-linen bg-paper p-4 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-clay/30 hover:shadow-raised focus-visible:outline-offset-2"
          >
            <card.icon className="size-5 text-clay" aria-hidden="true" />
            <span className="mt-4 block text-sm font-semibold text-cocoa">{card.label}</span>
            <span className="mt-0.5 block text-xs text-cocoa-soft">{card.value}</span>
          </a>
        ))}
      </div>
      <Button
        type="button"
        variant="outline"
        onClick={copyPhone}
        className="mt-4 h-11 min-h-[44px] gap-2 rounded-full border-clay/25 bg-paper px-5 text-clay hover:bg-sand"
      >
        <Copy className="size-4" aria-hidden="true" />
        Sao chép số điện thoại
      </Button>
    </div>
  );
}
