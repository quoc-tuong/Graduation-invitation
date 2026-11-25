export async function copyInviteLink(title: string): Promise<"copied" | "shared" | "manual"> {
  const url = window.location.href;
  try {
    await navigator.clipboard.writeText(url);
    return "copied";
  } catch {
    if (navigator.share) {
      await navigator.share({ title, url });
      return "shared";
    }
    return "manual";
  }
}
