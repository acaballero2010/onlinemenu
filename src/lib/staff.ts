export const STAFF_EMAILS = ["acaballero.zero@gmail.com"] as const;

export function isStaffEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return STAFF_EMAILS.includes(
    email.trim().toLowerCase() as (typeof STAFF_EMAILS)[number]
  );
}
