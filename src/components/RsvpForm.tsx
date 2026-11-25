import { useEffect, useMemo, useState } from "react";
import { Check, Copy, MailOpen, Send } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { eventDetails } from "../data/event";
import { validateName, MAX_NAME_LENGTH } from "../lib/validateName";
import { attendingLabels, buildMailtoUrl, buildRsvpMessage, type RsvpAttending } from "../lib/rsvpMessage";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const slots = ["16:30–17:00", "17:00–17:30", "17:30–18:00", "18:00–18:30"];

export function RsvpForm() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<RsvpAttending>("yes");
  const [slot, setSlot] = useState("");
  const [message, setMessage] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState(false);

  const dirty = useMemo(
    () => name.trim().length > 0 || message.trim().length > 0 || slot.length > 0 || attending !== "yes",
    [attending, message, name, slot],
  );

  useEffect(() => {
    if (!dirty || prepared) return;
    const handler = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty, prepared]);

  function validate(): string | null {
    const { value, error } = validateName(name);
    if (error) {
      setNameError(error);
      return null;
    }
    return value;
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const value = validate();
    if (!value) return;

    const payload = { name: value, attending, slot, message };
    const text = buildRsvpMessage(payload);

    try {
      await navigator.clipboard.writeText(text);
      toast.success("Đã sao chép lời hẹn", { description: "Dán gửi cho Tường qua Zalo/Messenger nếu mail chưa mở." });
    } catch {
      toast.message("Đã chuẩn bị lời hẹn", { description: "Nếu clipboard bị chặn, bấm sao chép ở dưới." });
    }

    window.location.href = buildMailtoUrl(payload);
    setPrepared(true);
  }

  async function copyPrepared() {
    const value = validate();
    if (!value) return;
    const text = buildRsvpMessage({ name: value, attending, slot, message });
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Đã sao chép lời hẹn");
    } catch {
      toast.error("Không sao chép được");
    }
  }

  function openPersonalInvite() {
    const value = validate();
    if (!value) return;
    navigate(`/invitation?name=${encodeURIComponent(value)}`);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="rsvp-name" className="text-sm font-semibold text-cocoa">
          Tên của bạn <span aria-hidden="true">*</span>
        </Label>
        <Input
          id="rsvp-name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (nameError) setNameError(validateName(e.target.value).error);
          }}
          onBlur={() => setNameError(validateName(name).error)}
          maxLength={MAX_NAME_LENGTH}
          placeholder="Ví dụ: Minh Anh…"
          autoComplete="off"
          spellCheck={false}
          inputMode="text"
          name="guest-name"
          aria-invalid={Boolean(nameError)}
          aria-describedby={nameError ? "rsvp-name-error" : "rsvp-name-hint"}
          className="h-12 min-h-[48px] rounded-xl border-linen bg-white px-4 text-base text-cocoa placeholder:text-cocoa-soft/60 focus-visible:border-clay"
        />
        {nameError ? (
          <p id="rsvp-name-error" role="alert" className="text-sm font-medium text-red-700">
            {nameError}
          </p>
        ) : (
          <p id="rsvp-name-hint" className="text-sm text-cocoa-soft">
            Tối đa {MAX_NAME_LENGTH} ký tự, bao gồm khoảng trắng — để {eventDetails.graduateShort} đón bạn chu đáo.
          </p>
        )}
      </div>

      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold text-cocoa">Bạn có thể ghé không?</legend>
        <RadioGroup
          value={attending}
          onValueChange={(v) => setAttending(v as RsvpAttending)}
          className="grid gap-2 sm:grid-cols-3"
        >
          {(Object.keys(attendingLabels) as RsvpAttending[]).map((key) => (
            <label
              key={key}
              htmlFor={`attend-${key}`}
              className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                attending === key
                  ? "border-clay/30 bg-amber-soft/70 text-clay-deep shadow-card"
                  : "border-linen bg-paper text-cocoa hover:border-clay/20 hover:bg-sand"
              }`}
            >
              <RadioGroupItem id={`attend-${key}`} value={key} className="border-clay/40 text-clay" />
              {attendingLabels[key]}
            </label>
          ))}
        </RadioGroup>
      </fieldset>

      {attending === "yes" ? (
        <div className="space-y-2">
          <Label htmlFor="rsvp-slot" className="text-sm font-semibold text-cocoa">
            Khung giờ bạn ghé (dự kiến)
          </Label>
          <Select value={slot} onValueChange={setSlot}>
            <SelectTrigger
              id="rsvp-slot"
              className="h-12 min-h-[48px] w-full rounded-xl border-linen bg-white px-4 text-base text-cocoa focus:border-clay focus:ring-clay/20"
            >
              <SelectValue placeholder="Chọn khoảng giờ bạn ghé…" />
            </SelectTrigger>
            <SelectContent className="border-linen bg-paper">
              {slots.map((s) => (
                <SelectItem key={s} value={s} className="min-h-[44px] cursor-pointer">
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="rsvp-message" className="text-sm font-semibold text-cocoa">
          Gửi {eventDetails.graduateShort} một lời nhắn <span className="font-normal text-cocoa-soft">(không bắt buộc)</span>
        </Label>
        <Textarea
          id="rsvp-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={500}
          rows={4}
          placeholder="Chúc mừng tốt nghiệp nha…"
          spellCheck={false}
          className="min-h-[120px] rounded-xl border-linen bg-white px-4 py-3 text-base text-cocoa placeholder:text-cocoa-soft/60 focus-visible:border-clay"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          type="submit"
          className="h-12 min-h-[48px] flex-1 gap-2 rounded-full bg-clay px-6 text-base font-semibold text-amber-soft hover:bg-clay-deep"
        >
          <Send className="size-4" aria-hidden="true" />
          Gửi lời hẹn đến {eventDetails.graduateShort}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={copyPrepared}
          className="h-12 min-h-[48px] gap-2 rounded-full border-clay/25 bg-paper px-5 text-clay hover:bg-sand"
        >
          <Copy className="size-4" aria-hidden="true" />
          Sao chép
        </Button>
      </div>

      {prepared ? (
        <div className="flex flex-col gap-3 rounded-2xl border border-clay/20 bg-amber-soft/40 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2 text-sm text-clay-deep">
            <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            Lời hẹn đã được chuẩn bị. Tên của bạn cũng có thể tạo thiệp riêng để lưu giữ.
          </p>
          <Button
            type="button"
            onClick={openPersonalInvite}
            className="h-11 min-h-[44px] shrink-0 gap-2 rounded-full bg-clay-deep px-5 text-amber-soft hover:bg-cocoa"
          >
            <MailOpen className="size-4" aria-hidden="true" />
            Xem thiệp của bạn
          </Button>
        </div>
      ) : (
        <p className="text-xs leading-relaxed text-cocoa-soft">
          Gửi lời hẹn sẽ mở ứng dụng email và sao chép nội dung — {eventDetails.graduateShort} sẽ nhận được khi bạn bấm gửi. Không có máy chủ lưu trữ.
        </p>
      )}
    </form>
  );
}
