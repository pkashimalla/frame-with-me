const allowlist = (process.env.ADMIN_EMAIL_ALLOWLIST ?? '')
  .split(',')
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return allowlist.includes(email.toLowerCase());
}

export function assertAdminEmail(email: string | null | undefined): void {
  if (!isAdminEmail(email)) {
    throw new Error('admin_forbidden');
  }
}
