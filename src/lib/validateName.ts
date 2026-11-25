export const MAX_NAME_LENGTH = 15;

export function validateName(raw: string): { value: string; error: string | null } {
  const value = raw.trim().replace(/\s+/g, " ");
  if (!value) return { value, error: "Vui lòng nhập tên khách mời." };
  if (value.length > MAX_NAME_LENGTH)
    return { value, error: `Tên tối đa ${MAX_NAME_LENGTH} ký tự.` };
  return { value, error: null };
}
