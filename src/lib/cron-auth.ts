import { createHash, timingSafeEqual } from 'node:crypto';

const digest = (value: string) => createHash('sha256').update(value).digest();

/** True only for the scheduler's bearer secret. Without a configured secret nothing passes, not even "Bearer undefined". */
export function isCronRequest(authHeader: string | null | undefined): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret || !authHeader) return false;
  return timingSafeEqual(digest(authHeader), digest(`Bearer ${secret}`));
}
