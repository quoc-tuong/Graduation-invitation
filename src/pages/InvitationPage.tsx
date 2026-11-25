import { useState } from "react";
import { ArrowLeft, Check, Download, Link2, LoaderCircle } from "lucide-react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { eventDetails } from "../data/event";
import { Button } from "@/components/ui/button";
import { EventDetails } from "../components/EventDetails";
import { InvitationCard } from "../components/InvitationCard";
import { Reveal } from "../components/Reveal";
import { SiteHeader } from "../components/SiteHeader";
import { downloadInvitation } from "../lib/downloadInvitation";
import { copyInviteLink } from "../lib/share";
import { Toaster } from "@/components/ui/sonner";

type Status = "idle" | "working" | "done" | "error";

export function InvitationPage() {
  const [params] = useSearchParams();
  const guestName = params.get("name")?.trim() ?? "";
  const [downloadStatus, setDownloadStatus] = useState<Status>("idle");
  const [shareStatus, setShareStatus] = useState<Status>("idle");

  if (!guestName) return <Navigate to="/" replace />;

  async function handleDownload() {
    setDownloadStatus("working");
    try {
      await downloadInvitation(guestName);
      setDownloadStatus("done");
      toast.success("Đã tải thiệp mời", { description: "Ảnh PNG đã lưu vào máy của bạn." });
    } catch {
      setDownloadStatus("error");
      toast.error("Không tải được ảnh thiệp", { description: "Hãy thử lại hoặc kiểm tra kết nối." });
    }
  }

  async function handleShare() {
    setShareStatus("working");
    try {
      const result = await copyInviteLink(`Thiệp mời tốt nghiệp — ${eventDetails.graduateName}`);
      if (result === "copied") {
        setShareStatus("done");
        toast.success("Đã sao chép liên kết thiệp");
      } else if (result === "shared") {
        setShareStatus("done");
        toast.success("Đã mở ứng dụng chia sẻ");
      } else {
        setShareStatus("error");
        toast.error("Không sao chép được", { description: "Hãy sao chép thủ công địa chỉ trên thanh trình duyệt." });
      }
    } catch {
      setShareStatus("error");
      toast.error("Không chia sẻ được lúc này");
    }
  }

  return (
    <div className="min-h-screen bg-cream">
      <SiteHeader showNav={false} />
      <Toaster position="top-center" richColors />
      <main className="mx-auto flex w-full max-w-2xl flex-col px-5 pb-12 pt-24 sm:px-8 sm:pt-28">
        <Reveal>
          <Link
            to="/#loi-nhan"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-2 py-2 text-sm font-semibold text-clay transition-colors hover:bg-sand"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Đổi tên khách mời
          </Link>
        </Reveal>

        <Reveal delay={0.08} className="mt-4">
          <InvitationCard guestName={guestName} />
        </Reveal>

        <Reveal delay={0.14} className="mt-8">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.26em] text-clay">
            {eventDetails.degree} · {eventDetails.dateShort}
          </p>
          <h1 className="mt-3 text-center font-display text-2xl leading-tight text-cocoa sm:text-3xl">
            Xin chào, {guestName}
          </h1>
          <p className="mt-3 text-center text-sm leading-relaxed text-cocoa-soft sm:text-base">
            {eventDetails.graduateName} trân trọng mời bạn đến chung vui. Tải ảnh thiệp để lưu giữ
            hoặc sao chép liên kết để gửi cho người thân.
          </p>
        </Reveal>

        <Reveal delay={0.2} className="mt-6">
          <EventDetails />
        </Reveal>

        <Reveal delay={0.26} className="mt-8">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              onClick={handleDownload}
              disabled={downloadStatus === "working"}
              className="h-12 min-h-[48px] flex-1 gap-2 rounded-full bg-clay px-6 text-base font-semibold text-amber-soft hover:bg-clay-deep"
            >
              {downloadStatus === "working" ? (
                <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
              ) : downloadStatus === "done" ? (
                <Check className="size-5" aria-hidden="true" />
              ) : (
                <Download className="size-5" aria-hidden="true" />
              )}
              {downloadStatus === "working"
                ? "Đang tạo ảnh…"
                : downloadStatus === "done"
                  ? "Đã tải thiệp"
                  : "Tải ảnh thiệp"}
            </Button>
            <Button
              variant="outline"
              onClick={handleShare}
              disabled={shareStatus === "working"}
              className="h-12 min-h-[48px] flex-1 gap-2 rounded-full border-clay/25 bg-paper px-6 text-base font-semibold text-clay hover:bg-sand"
            >
              {shareStatus === "working" ? (
                <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
              ) : shareStatus === "done" ? (
                <Check className="size-5" aria-hidden="true" />
              ) : (
                <Link2 className="size-5" aria-hidden="true" />
              )}
              {shareStatus === "working" ? "Đang xử lý…" : "Sao chép liên kết"}
            </Button>
          </div>
          <p className="mt-5 text-center text-xs leading-relaxed text-cocoa-soft">
            {eventDetails.graduateName} hẹn gặp bạn tại {eventDetails.venue}, {eventDetails.dateShort} · {eventDetails.timeLabel}.
          </p>
        </Reveal>
      </main>
    </div>
  );
}
