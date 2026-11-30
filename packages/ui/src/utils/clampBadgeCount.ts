/** Display helper for unread badges — caps at `9+`. */
export function clampBadgeCount(count: number): string | null {
  if (!Number.isFinite(count) || count <= 0) return null;
  if (count > 9) return '9+';
  return String(Math.floor(count));
}
